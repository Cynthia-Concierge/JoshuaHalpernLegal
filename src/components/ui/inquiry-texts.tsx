import { useEffect, useRef, useState } from "react";

export interface TextPreference {
  sms_consent: boolean;
  submission_id: string;
  consent_revision: string;
}

// A failed request can be retried with the same ID. A change to the contact
// or preference starts a new request. No form contents go into browser storage.
export function useInquiryTexts(open = true) {
  const [checked, onChange] = useState(false);
  const attempt = useRef<{ key: string; id: string } | null>(null);
  useEffect(() => {
    if (!open) {
      onChange(false);
      attempt.current = null;
    }
  }, [open]);

  function preference(email: string, phone: string): TextPreference {
    const key = JSON.stringify([email.trim().toLowerCase(), phone, checked]);
    if (attempt.current?.key !== key) {
      const bytes = crypto.getRandomValues(new Uint8Array(16));
      const id = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
      attempt.current = { key, id };
    }
    return {
      submission_id: attempt.current.id,
      sms_consent: checked,
      consent_revision: "inquiry-2026-12-22-v1",
    };
  }
  return { checked, onChange, preference };
}

export function InquiryTexts({ checked, onChange, disabled }: {
  checked: boolean; onChange: (value: boolean) => void; disabled: boolean;
}) {
  return (
    <div className="text-xs text-slate-600 leading-relaxed">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" name="sms_consent" checked={checked}
          disabled={disabled} onChange={e => onChange(e.target.checked)}
          className="flex-shrink-0 mt-0.5 w-5 h-5 rounded accent-slate-900" />
        <span>
          <strong className="text-slate-900">Text me about my inquiry (optional).</strong>{" "}
          I agree to receive automated texts from Legal Halp (LH Law Holdings LLC)
          about scheduling, reminders and service updates. Frequency varies.
          Message and data rates may apply. Reply STOP to opt out or HELP for help.
          Consent is optional for all services.
        </span>
      </label>
      <div className="pl-7 mt-1 flex flex-wrap gap-x-3">
        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy policy</a>
        <a href="/terms" target="_blank" rel="noopener noreferrer" className="underline">Terms</a>
      </div>
    </div>
  );
}
