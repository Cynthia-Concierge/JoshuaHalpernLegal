import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/posthog";
import { getAttribution } from "@/utils/attribution";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    Calendly?: {
      initInlineWidget: (opts: {
        url: string;
        parentElement: HTMLElement;
        prefill?: { name?: string; email?: string };
      }) => void;
    };
  }
}

const CALENDLY_BASE = "https://calendly.com/legalhalp/15-minute-legal-consult";

interface CalendlyPrefill {
  name?: string;
  email?: string;
  phone?: string;
  additionalInfo?: string;
  under250k?: boolean;
}

function readPrefill(): CalendlyPrefill | undefined {
  try {
    const raw = sessionStorage.getItem("lh_calendly_prefill");
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    const name = typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.trim() : undefined;
    const email = typeof parsed.email === "string" && parsed.email.trim() ? parsed.email.trim() : undefined;
    const phone = typeof parsed.phone === "string" && parsed.phone.trim() ? parsed.phone.trim() : undefined;
    const additionalInfo = typeof parsed.additionalInfo === "string" && parsed.additionalInfo.trim() ? parsed.additionalInfo.trim() : undefined;
    const under250k = parsed.under250k === true;
    if (!name && !email && !phone && !additionalInfo && !under250k) return undefined;
    return { name, email, phone, additionalInfo, under250k };
  } catch {
    return undefined;
  }
}

function buildCalendlyParams(prefill?: CalendlyPrefill, inline = false): URLSearchParams {
  const params = new URLSearchParams();
  if (inline) {
    params.set("hide_gdpr_banner", "1");
    params.set("background_color", "ffffff");
    params.set("text_color", "0f172a");
    params.set("primary_color", "3b82f6");
  }
  if (prefill?.name) params.set("name", prefill.name);
  if (prefill?.email) params.set("email", prefill.email);
  if (prefill?.phone) {
    params.set("location", prefill.phone);
    params.set("a2", prefill.phone);
  }
  if (prefill?.additionalInfo) params.set("a1", prefill.additionalInfo);
  const attr = getAttribution();
  if (attr.utm_source) params.set("utm_source", attr.utm_source);
  if (attr.utm_medium) params.set("utm_medium", attr.utm_medium);
  if (attr.utm_campaign) params.set("utm_campaign", attr.utm_campaign);
  if (attr.utm_content) params.set("utm_content", attr.utm_content);
  if (attr.utm_term) params.set("utm_term", attr.utm_term);
  return params;
}

const ThankYou = () => {
  const location = useLocation();
  const [calendar, setCalendar] = useState<"loading" | "slow" | "ready" | "selected" | "booked">("loading");
  const zone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone?.replace(/_/g, " "), []);
  const isUnder250k = useMemo(() => {
    const stateFlag = (location.state as { under250k?: boolean } | null)?.under250k;
    if (typeof stateFlag === "boolean") return stateFlag;
    return Boolean(readPrefill()?.under250k);
  }, [location.state]);

  const directCalendlyUrl = useMemo(() => {
    const qs = buildCalendlyParams(readPrefill(), false).toString();
    return qs ? `${CALENDLY_BASE}?${qs}` : CALENDLY_BASE;
  }, []);

  // Load Calendly embed script cleanly (handles cached script & React remounts).
  // Skip completely for Under-$250K submissions so non-qualifying leads never book.
  useEffect(() => {
    if (isUnder250k) {
      trackEvent("thank_you_under_250k_gated", { page: "/lawyeroncall/thank-you" });
      return;
    }
    const mountWidget = () => {
      const el = document.getElementById("calendly-embed");
      if (!el || !window.Calendly) return;
      el.innerHTML = "";
      const prefill = readPrefill();
      const attr = getAttribution();
      const utm = {
        ...(attr.utm_campaign ? { utmCampaign: attr.utm_campaign } : {}),
        ...(attr.utm_source ? { utmSource: attr.utm_source } : {}),
        ...(attr.utm_medium ? { utmMedium: attr.utm_medium } : {}),
        ...(attr.utm_content ? { utmContent: attr.utm_content } : {}),
        ...(attr.utm_term ? { utmTerm: attr.utm_term } : {}),
      };
      const inlineUrl = `${CALENDLY_BASE}?${buildCalendlyParams(prefill, true).toString()}`;
      (window.Calendly.initInlineWidget as (opts: Record<string, unknown>) => void)({
        url: inlineUrl,
        parentElement: el,
        ...(prefill ? {
          prefill: {
            ...(prefill.name ? { name: prefill.name } : {}),
            ...(prefill.email ? { email: prefill.email } : {}),
            ...(prefill.phone ? { location: prefill.phone } : {}),
            customAnswers: {
              ...(prefill.additionalInfo ? { a1: prefill.additionalInfo } : {}),
              ...(prefill.phone ? { a2: prefill.phone } : {}),
            },
          },
        } : {}),
        ...(Object.keys(utm).length ? { utm } : {}),
      });
      trackEvent("calendly_loaded", { page: "/lawyeroncall/thank-you", prefilled: Boolean(prefill?.email) });
    };

    let linkEl = document.querySelector('link[href="https://assets.calendly.com/assets/external/widget.css"]') as HTMLLinkElement | null;
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.href = "https://assets.calendly.com/assets/external/widget.css";
      linkEl.rel = "stylesheet";
      document.head.appendChild(linkEl);
    }

    let scriptEl = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]') as HTMLScriptElement | null;
    if (window.Calendly) {
      mountWidget();
    } else if (scriptEl) {
      scriptEl.addEventListener("load", mountWidget, { once: true });
    } else {
      scriptEl = document.createElement("script");
      scriptEl.src = "https://assets.calendly.com/assets/external/widget.js";
      scriptEl.async = true;
      scriptEl.addEventListener("load", mountWidget, { once: true });
      document.head.appendChild(scriptEl);
    }

    const timer = window.setTimeout(() => {
      setCalendar(current => current === "loading" ? "slow" : current);
    }, 8000);
    const handleCalendlyMsg = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const frame = document.querySelector<HTMLIFrameElement>("#calendly-embed iframe");
      if (!frame || frame.contentWindow !== e.source) return;
      if (e.data?.event === "calendly.event_type_viewed") {
        setCalendar(s => s === "booked" ? s : "ready");
        trackEvent("consult_calendar_ready", { page: "/lawyeroncall/thank-you" });
      }
      if (e.data?.event === "calendly.date_and_time_selected") {
        setCalendar(s => s === "booked" ? s : "selected");
        trackEvent("consult_time_selected", { page: "/lawyeroncall/thank-you" });
      }
      if (e.data?.event === "calendly.event_scheduled") {
        setCalendar("booked");
        trackEvent("calendly_booked", { page: "/lawyeroncall/thank-you" });
      }
    };
    window.addEventListener("message", handleCalendlyMsg);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", handleCalendlyMsg);
    };
  }, [isUnder250k]);

  if (isUnder250k) {
    return (
      <div className="min-h-screen bg-white px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center animate-scale-in">
              <CheckCircle2 className="w-12 h-12 text-slate-500" />
            </div>
          </div>

          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Thanks for Reaching Out.
            </h1>
            <p className="text-lg text-slate-600">
              We&apos;ve received your info.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-8 text-slate-700 space-y-4">
            <p className="font-semibold text-slate-900">
              Lawyer On Call is built for established businesses generating $250K+ in annual revenue.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              Our flat-fee outside general counsel plans start at <span className="font-semibold text-slate-900">$2,500/month</span>, which typically isn&apos;t cost-effective for businesses under $250K in annual revenue. Because of that, we don&apos;t schedule intro consultations at this stage.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              We&apos;d love to work with you as your business grows. If you selected the wrong revenue range by mistake, you can head back and resubmit the form.
            </p>
          </div>

          <div className="text-center mt-8">
            <Link
              to="/lawyeroncall"
              className="text-blue-600 hover:text-blue-500 text-sm font-medium underline transition-colors"
            >
              ← Back to Lawyer On Call
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white px-3 sm:px-5 py-5 sm:py-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center">
          <p className="flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Inquiry received
          </p>
          <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" aria-live="polite">
            {calendar === "booked" ? "Your consultation is booked" : calendar === "selected" ? "Confirm your details below" : "Choose a time for your 15-minute call"}
          </h1>
          {calendar === "booked" ? (
            <p className="my-4 text-slate-600">Check your email for the calendar invitation and call details.</p>
          ) : (
            <>
              <p className="mt-2 text-sm text-slate-600">
                {calendar === "selected" ? "Finish scheduling in the calendar to reserve your time." : "Select a date and time, then confirm your appointment."}
                {zone && <span className="block text-xs mt-1">Your device time zone is {zone}. Check the calendar time zone before booking.</span>}
              </p>
              <p className="mt-3 text-sm text-slate-700">Business and transactional counsel · Monthly plans from <strong>$2,500</strong></p>
              <p className="text-xs text-slate-500">We do not handle litigation, court appearances, criminal, family, divorce, personal injury or immigration matters.</p>
              <div className="my-3" role="status">
                {calendar === "slow" && <p className="text-sm text-slate-700">Calendar taking too long? Continue in a new tab.</p>}
                <a href={directCalendlyUrl} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackEvent("calendly_direct_clicked", { page: "/lawyeroncall/thank-you", calendar })}
                  className={"inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold " +
                    (calendar === "slow" ? "bg-blue-700 text-white" : "text-blue-700 underline underline-offset-4")}>
                  Open calendar in a new tab <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </>
          )}
        </header>
        {/* Calendly Inline Embed */}
        <div className="-mx-3 sm:mx-0 sm:border border-slate-200 rounded-2xl mb-8 shadow-sm">
          <div
            id="calendly-embed"
            style={{ width: "100%" }}
            className="min-h-[960px] h-[960px] sm:min-h-[780px] sm:h-[780px]"
          />
        </div>

        {/* What to Expect */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 mb-8 animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <h3 className="text-lg font-bold text-slate-900 mb-4">On the call, we'll cover:</h3>
          <div className="space-y-3">
            {[
              "Your company, your entities, and what's on your plate",
              "What a monthly plan would cover for your business",
              "Whether it's the right fit (no pressure either way)",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-600 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            to="/lawyeroncall"
            className="text-slate-400 hover:text-slate-900 text-sm underline transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
