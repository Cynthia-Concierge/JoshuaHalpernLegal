import { InquiryTexts, useInquiryTexts, type TextPreference } from "@/components/ui/inquiry-texts";
import React, { useEffect, useState } from 'react';
import { isValidPhoneNumber } from 'libphonenumber-js';
import { X, Lock, ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/posthog';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    phone: string;
    preference: TextPreference;
    businessType?: string;
    state?: string;
    additionalInfo?: string;
  }) => void | Promise<void>;
}

const REVENUE_OPTIONS = ["Under $250K", "$250K to $1M", "$1M to $5M", "$5M+"];

const LABEL = "block text-[11px] font-semibold text-slate-500 mb-1.5 uppercase tracking-widest";
const INPUT = "w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/5 outline-none transition-all bg-white text-slate-900 text-[16px] placeholder:text-slate-300 touch-manipulation";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeUsPhone(raw: string): string | null {
  const digits = raw.replace(/[^\d]/g, '');
  let candidate = '';
  if (digits.length === 10) {
    candidate = `+1${digits}`;
  } else if (digits.length === 11 && digits.startsWith('1')) {
    candidate = `+${digits}`;
  } else if (raw.trim().startsWith('+') && digits.length >= 10 && digits.length <= 15) {
    candidate = `+${digits}`;
  } else {
    return null;
  }
  if (isValidPhoneNumber(candidate, 'US')) return candidate;
  return null;
}

function formatUsPhoneAsYouType(raw: string): string {
  let digits = raw.replace(/[^\d]/g, '');
  // Strip leading US country code "1" from autofill/paste like "+1 (216) 444-0199" or "12164440199"
  if (digits.length >= 11 && digits.startsWith('1')) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

const Disclaimer = () => (
  <div className="text-center space-y-1">
    <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-medium uppercase tracking-widest">
      <Lock className="w-3 h-3" />
      <span>Confidential. No obligation.</span>
    </div>
    <p className="text-[10px] text-slate-400 leading-snug">
      Submitting this form does not create an attorney-client relationship.
    </p>
  </div>
);

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const texts = useInquiryTexts(isOpen);
  const [phone, setPhone] = useState("");
  const [revenue, setRevenue] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [revenueError, setRevenueError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      trackEvent("modal_opened", { modal: "lawyer_on_call" });
    } else {
      setSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCloseClick = () => {
    if (submitting) return;
    trackEvent("modal_closed", { modal: "lawyer_on_call", step: 1 });
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleCloseClick();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const additionalInfo = ((form.elements.namedItem("additionalInfo") as HTMLTextAreaElement)?.value || "").trim();

    if (!isValidEmail(email)) {
      trackEvent("form_validation_error", { modal: "lawyer_on_call", field: "email" });
      setEmailError("Please enter a valid email address.");
      return;
    }

    const e164Phone = normalizeUsPhone(phone);
    if (!e164Phone) {
      trackEvent("form_validation_error", { modal: "lawyer_on_call", field: "phone" });
      setPhoneError("Please enter a valid 10-digit US phone number.");
      return;
    }

    if (!revenue) {
      trackEvent("form_validation_error", { modal: "lawyer_on_call", field: "revenue" });
      setRevenueError("Please choose your company's annual revenue.");
      document.getElementById("lh-revenue-group")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    trackEvent("form_step1_submitted", { modal: "lawyer_on_call", revenue });
    try {
      await onSubmit({
        name,
        email,
        phone: e164Phone,
        preference: texts.preference(email, e164Phone),
        businessType: `Annual revenue: ${revenue}`,
        additionalInfo,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center px-2 pt-3 pb-10 sm:px-4 sm:py-6 bg-black/60 overflow-y-auto overscroll-contain touch-manipulation"
      onClick={handleBackdropClick}
      style={{
        minHeight: '100dvh',
        WebkitOverflowScrolling: 'touch',
      }}
    >
      <div
        className="relative w-full max-w-[390px] sm:max-w-[420px] bg-white rounded-2xl sm:rounded-3xl shadow-[0_25px_60px_-12px_rgba(0,0,0,0.25)] overflow-x-hidden"
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={handleCloseClick}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 p-1.5 rounded-full hover:bg-slate-100 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>

        <div className="p-5 sm:p-8 pb-[max(16px,env(safe-area-inset-bottom))]">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-[20px] sm:text-[22px] leading-tight font-bold text-slate-900 tracking-tight mb-1.5">
              Get Your Company's<br />
              <span className="text-blue-600">General Counsel.</span>
            </h3>
            <p className="text-slate-500 text-[13px] leading-snug font-medium">
              Free 15-minute call. Pick your time on the next screen.
            </p>
          </div>

          <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit}>
            {/* Annual revenue FIRST so mobile users tap before iOS keyboard opens */}
            <div id="lh-revenue-group" className="group">
              <label className={LABEL}>
                1. Company Annual Revenue <span className="text-blue-600">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {REVENUE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => { setRevenue(option); setRevenueError(""); }}
                    className={`py-2.5 px-3 rounded-xl border text-[14px] font-semibold transition-all touch-manipulation ${
                      revenue === option
                        ? "border-slate-900 bg-slate-900 text-white"
                        : revenueError
                        ? "border-red-300 bg-white text-slate-700 hover:border-slate-400"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {revenueError && (
                <p className="mt-1 text-xs text-red-500">{revenueError}</p>
              )}
            </div>

            {/* Full Name */}
            <div className="group">
              <label className={LABEL}>Full Name</label>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Your full name"
                className={INPUT}
              />
            </div>

            {/* Email */}
            <div className="group">
              <label className={LABEL}>Email</label>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                onChange={() => setEmailError("")}
                className={`${INPUT} ${emailError ? "border-red-400 focus:border-red-400" : ""}`}
              />
              {emailError && (
                <p className="mt-1 text-xs text-red-500">{emailError}</p>
              )}
            </div>

            {/* Phone — native tel input so iOS/Android autofill & cursor never fight a forced +1 prefix */}
            <div className="group">
              <label className={LABEL}>Phone Number</label>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => {
                  const val = e.target.value;
                  // Let users delete/edit freely on iOS without cursor-jump; auto-format full autofill/paste
                  const digits = val.replace(/[^\d]/g, '');
                  if (digits.length >= 10 && val.length > phone.length + 1) {
                    setPhone(formatUsPhoneAsYouType(val));
                  } else {
                    setPhone(val);
                  }
                  setPhoneError("");
                }}
                onBlur={(e) => {
                  const formatted = formatUsPhoneAsYouType(e.target.value);
                  if (formatted) setPhone(formatted);
                }}
                placeholder="(555) 123-4567"
                className={`${INPUT} ${phoneError ? "border-red-400 focus:border-red-400" : ""}`}
              />
              {phoneError && (
                <p className="mt-1 text-xs text-red-500">{phoneError}</p>
              )}
            </div>

            {/* Optional brief note */}
            <div className="group">
              <label className={LABEL}>
                What's on your plate? <span className="normal-case tracking-normal font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                name="additionalInfo"
                rows={2}
                placeholder="Contracts, deals, entity setup, or general counsel support"
                className={`${INPUT} resize-none`}
              />
            </div>

            <InquiryTexts checked={texts.checked} onChange={texts.onChange} disabled={submitting} />

            {/* CTA */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2.5 group text-[15px] bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white"
              >
                <span>{submitting ? "Submitting..." : revenue === "Under $250K" ? "Submit Inquiry" : "Continue to Pick a Time"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <Disclaimer />
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
