"use client";

import { CheckCircle2, FileDown, ShieldAlert, Wallet } from "lucide-react";
import { PROJECT_ASSUMPTIONS } from "@/data/proposal-data";

interface AssumptionsTabProps {
  onOpenExecutivePdf: () => void;
}

export function AssumptionsTab({ onOpenExecutivePdf }: AssumptionsTabProps) {
  const getCardStyle = (id: "inclusions" | "exclusions" | "payment") => {
    switch (id) {
      case "inclusions":
        return {
          surface: "bg-[#ECFDF5] border-[#10B981]/35",
          badge: "bg-[#10B981] text-[#052E22]",
          Icon: CheckCircle2,
          iconColor: "text-[#047857]",
          titleColor: "text-[#052E22]",
          textColor: "text-[#065F46]",
        };
      case "exclusions":
        return {
          surface: "bg-white border-[#E5E7EB]",
          badge: "bg-[#F1F5F9] text-[#121417]",
          Icon: ShieldAlert,
          iconColor: "text-[#525C6B]",
          titleColor: "text-[#121417]",
          textColor: "text-[#475569]",
        };
      case "payment":
        return {
          surface: "bg-[#FEF9EC] border-[#C5A059]/60",
          badge: "bg-[#241F17] text-[#E8CF96]",
          Icon: Wallet,
          iconColor: "text-[#8A6A28]",
          titleColor: "text-[#121417]",
          textColor: "text-[#475569]",
        };
    }
  };

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
            Project Assumptions &amp; IoM Terms
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            Structured placeholder assumptions for DAMAC internal IoM budget
            approval, covering scope inclusions, exclusions, and payment terms.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenExecutivePdf}
          className="inline-flex items-center gap-1.5 min-h-[44px] self-start sm:self-auto rounded-xl bg-[#10B981] px-4 py-2 text-[12.5px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors shrink-0"
        >
          <FileDown className="w-4 h-4" strokeWidth={2.2} />
          <span>Export Executive PDF Summary</span>
        </button>
      </div>

      {/* 3 Structured Project Assumptions Placeholder Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {PROJECT_ASSUMPTIONS.map((item) => {
          const style = getCardStyle(item.id);
          const Icon = style.Icon;
          return (
            <section
              key={item.id}
              aria-label={item.title}
              className={`rounded-2xl border p-5 md:p-6 flex flex-col justify-between gap-4 ${style.surface}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${style.iconColor}`}
                      strokeWidth={2}
                    />
                    <h2 className={`text-[18px] font-bold ${style.titleColor}`}>
                      {item.title}
                    </h2>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold shrink-0 ${style.badge}`}
                  >
                    {item.badge}
                  </span>
                </div>

                <ul className="space-y-3 pt-2 border-t border-black/10">
                  {item.placeholderBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-start gap-2.5 text-[13px] leading-relaxed ${style.textColor}`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-current mt-2 shrink-0 opacity-75"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-[11.5px] font-medium text-[#525C6B] pt-2 border-t border-black/5">
                Placeholder template — finalize details during IoM review.
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
