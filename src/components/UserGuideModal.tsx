"use client";

import { useEffect, useRef } from "react";
import { BookOpen, X } from "lucide-react";
import { HIGH_LEVEL_USER_GUIDE } from "@/data/proposal-data";

interface UserGuideModalProps {
  onClose: () => void;
}

export function UserGuideModal({ onClose }: UserGuideModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            document.activeElement === dialogRef.current
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center md:p-6 bg-black/50 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-guide-title"
        className="flex flex-col w-full h-full md:h-auto md:max-h-[88dvh] md:max-w-xl md:rounded-3xl bg-white border border-[#E5E7EB] shadow-2xl outline-none overflow-hidden animate-modal-rise"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 pt-[max(1rem,env(safe-area-inset-top))] md:pt-4 border-b border-[#E5E7EB] bg-[#F8F9FA]">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#047857]">
              <BookOpen className="w-4 h-4" strokeWidth={2.2} />
            </span>
            <div>
              <h2
                id="user-guide-title"
                className="text-[16px] font-bold text-[#121417]"
              >
                High-Level User Guide
              </h2>
              <p className="text-[12px] text-[#525C6B]">
                Simple 4-step walkthrough for any user
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close user guide"
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E5E7EB] text-[#121417] hover:bg-[#F1F5F9] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Plain-Language Steps */}
        <div className="flex-1 overflow-y-auto mobile-scroll p-4 sm:p-5 space-y-2.5 sm:space-y-3">
          {HIGH_LEVEL_USER_GUIDE.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#F8F9FA] border border-[#E5E7EB] p-3.5 sm:p-4 flex items-start gap-3"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#121417] text-white text-[13px] font-bold shrink-0">
                {item.step}
              </span>
              <div>
                <h3 className="text-[14.5px] font-bold text-[#121417]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[13px] text-[#475569] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-[#ECFDF5] border border-[#10B981]/30 p-3.5 sm:p-4 text-[12.5px] text-[#065F46] leading-relaxed">
            <strong>Using on Laptop, Android, or iPhone:</strong> The layout
            adjusts automatically to your screen size. On laptops, use the top
            menu tabs; on phones or tablets, tap the bottom tabs. You can also
            save it to your browser or phone home screen directly from your
            browser menu.
          </div>
        </div>

        {/* Close Footer */}
        <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:pb-4 border-t border-[#E5E7EB] bg-white">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-xl bg-[#121417] text-white text-[14px] font-semibold hover:bg-[#1E2229] transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
