import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";
import { trackEvent } from "@/lib/posthog";

export interface InstagramReel {
  code: string;
  title: string;
}

// Newest first. To add a reel, copy the code from its link:
// instagram.com/reel/CODE/ and put it at the top of this list.
export const INSTAGRAM_REELS: InstagramReel[] = [
  { code: "DhUFyD9zKUd", title: "Stop Paying Your Lawyer by the Hour" },
  { code: "DhBtlNUIFAA", title: "The Wrong First Legal Hire" },
  { code: "DgajLxKJ--A", title: "You're Using AI Wrong for Your Legal Questions" },
  { code: "DgVAEtEx1Yh", title: "If You're Using Claude and Chat for Your Contracts, Watch This" },
];

const InstagramReelCard: React.FC<{ reel: InstagramReel }> = ({ reel }) => {
  const [open, setOpen] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div data-card className="flex-shrink-0 w-[220px] md:w-[250px] snap-start">
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          trackEvent("instagram_reel_opened", { reel: reel.code });
        }}
        aria-label={`Play video: ${reel.title}`}
        className="relative block w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 group shadow-lg hover:shadow-xl transition-shadow"
      >
        {coverFailed ? (
          <span className="absolute inset-0 flex items-start justify-center px-5 pt-20 text-center text-white text-xl font-extrabold leading-snug">
            {reel.title}
          </span>
        ) : (
          <img
            src={`https://www.instagram.com/p/${reel.code}/media/?size=l`}
            alt=""
            loading="lazy"
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 group-hover:bg-white text-slate-900 text-xs font-semibold shadow-lg transition-all group-hover:scale-105">
          <Play className="w-3.5 h-3.5 fill-slate-900" />
          Watch
        </span>
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={reel.title}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-3"
          >
            <div
              className="relative w-full max-w-[380px] bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-end bg-slate-900 p-2">
                <button
                  type="button"
                  autoFocus
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <iframe
                src={`https://www.instagram.com/reel/${reel.code}/embed/`}
                title={reel.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="block w-full border-0"
                style={{ height: "min(660px, calc(100dvh - 90px))" }}
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

export default InstagramReelCard;
