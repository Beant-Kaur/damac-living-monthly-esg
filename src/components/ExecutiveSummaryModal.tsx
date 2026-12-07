"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { FileDown, Printer, X } from "lucide-react";
import {
  EDITORIAL_MONTHS,
  HERO_CONTENT,
  PROJECT_ASSUMPTIONS,
  WHY_IT_MATTERS,
  WORKFLOW_STAGES,
} from "@/data/proposal-data";
import {
  formatMoney,
  useCommercialFees,
} from "@/hooks/useCommercialFees";
import type { CommercialValues } from "@/types/proposal";

interface ExecutiveSummaryModalProps {
  onClose: () => void;
}

const PDF_COMMERCIAL_STAGES: {
  stage: string;
  scope: string;
  hoursKey: keyof CommercialValues;
  hoursFallback: string;
  amountKey: keyof CommercialValues;
}[] = [
  {
    stage: "Stage 01 · Ideation",
    scope: "Topic curation & alignment with DAMAC Community Managers",
    hoursKey: "stage1Hours",
    hoursFallback: "[2 hrs]",
    amountKey: "stage1Amount",
  },
  {
    stage: "Stage 02 · Asset Creation",
    scope: "Video, challenge, digest, or poll production & formatting",
    hoursKey: "stage2Hours",
    hoursFallback: "[Insert hrs]",
    amountKey: "stage2Amount",
  },
  {
    stage: "Stage 03 · Quality Gate",
    scope: "Corporate Communications review & revisions",
    hoursKey: "stage3Hours",
    hoursFallback: "[Insert hrs]",
    amountKey: "stage3Amount",
  },
  {
    stage: "Stage 04 · Marketing Review (If Necessary)",
    scope: "Optional design/brand alignment",
    hoursKey: "stage4Hours",
    hoursFallback: "[Insert hrs]",
    amountKey: "stage4Amount",
  },
  {
    stage: "Stage 05 · Live Release",
    scope: "App publishing handoff & monthly engagement summary",
    hoursKey: "stage5Hours",
    hoursFallback: "[Insert hrs]",
    amountKey: "stage5Amount",
  },
];

export function ExecutiveSummaryModal({ onClose }: ExecutiveSummaryModalProps) {
  const { values, totals } = useCommercialFees();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const dialogEl = dialogRef.current;

    const getFocusable = () => {
      if (!dialogEl) return [];
      return Array.from(
        dialogEl.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    };

    const focusables = getFocusable();
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const els = getFocusable();
        if (els.length === 0) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      prevFocus?.focus();
    };
  }, [onClose]);

  const totalHoursText =
    totals.totalHours !== null
      ? `${totals.totalHours % 1 === 0 ? totals.totalHours : totals.totalHours.toFixed(1)} hrs`
      : "[Total hrs]";

  const packageAmountText =
    values.packageAmountOverride.trim() !== ""
      ? values.packageAmountOverride
      : totals.packageAmount !== null
      ? formatMoney(totals.packageAmount, values.currency)
      : "[Insert Package Amount]";

  const annualInvestmentText =
    totals.annualTotal !== null
      ? formatMoney(totals.annualTotal, values.currency)
      : `[Package Amount × ${values.packagesCount}]`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exec-pdf-title"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center md:p-6 print:static print:bg-white print:p-0"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full h-full md:h-auto md:max-h-[90dvh] md:max-w-4xl bg-white md:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-modal-rise print-only-sheet"
      >
        {/* Top Modal Action Bar (hidden on print) */}
        <div className="no-print flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7EB] bg-[#F8F9FA] shrink-0 gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#047857] shrink-0">
              <FileDown className="w-4 h-4" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <h2
                id="exec-pdf-title"
                className="text-[15.5px] font-bold text-[#121417] truncate"
              >
                Executive PDF Summary — Internal IoM Synthesis
              </h2>
              <p className="text-[11.5px] text-[#525C6B] truncate">
                Print-ready brief combining Overview, Editorial Plan, Workflow,
                Commercials, and Assumptions.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#10B981] px-4 py-2 text-[13px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors"
            >
              <Printer className="w-4 h-4" strokeWidth={2.2} />
              <span>Print / Save as PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close executive summary"
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E5E7EB] text-[#121417] hover:bg-[#F1F5F9] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Print-Optimized Synthesis Content */}
        <div className="flex-1 overflow-y-auto mobile-scroll p-6 md:p-8 space-y-6 bg-white print:overflow-visible print:p-0">
          {/* Document Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-[#121417]">
            <div className="space-y-1 max-w-xl">
              <div className="text-[11.5px] font-bold text-[#047857]">
                Internal IoM Budget &amp; Executive Proposal Brief
              </div>
              <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
                {HERO_CONTENT.title}
              </h3>
              <p className="text-[12.5px] text-[#475569] leading-relaxed">
                {HERO_CONTENT.subtitle}
              </p>
            </div>

            <Image
              src="/damac-changemakers-logo.png"
              alt="DAMAC ChangeMakers"
              width={1024}
              height={341}
              className="h-9 w-auto object-contain"
            />
          </div>

          {/* 1. Problem & Solution */}
          <div className="print-avoid-break space-y-2.5">
            <h4 className="text-[15px] font-bold text-[#121417]">
              1. Overview — {WHY_IT_MATTERS.sectionTitle}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E5E7EB] p-4 space-y-2">
                <div className="text-[13px] font-bold text-[#121417]">
                  {WHY_IT_MATTERS.problem.title}
                </div>
                <ul className="space-y-1.5 text-[12px] text-[#475569]">
                  {WHY_IT_MATTERS.problem.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-[#10B981]/35 bg-[#ECFDF5] p-4 space-y-2">
                <div className="text-[13px] font-bold text-[#052E22]">
                  {WHY_IT_MATTERS.solution.title}
                </div>
                <ul className="space-y-1.5 text-[12px] text-[#065F46]">
                  {WHY_IT_MATTERS.solution.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 2. 4-Month Editorial Plan */}
          <div className="print-avoid-break space-y-2.5">
            <h4 className="text-[15px] font-bold text-[#121417]">
              2. 4-Month Editorial Plan Examples (1 Release per Month)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {EDITORIAL_MONTHS.map((m) => (
                <div
                  key={m.month}
                  className="rounded-xl border border-[#E5E7EB] p-3.5 space-y-1"
                >
                  <div className="text-[11.5px] font-bold text-[#047857]">
                    {m.monthLabel} · {m.formatTag} ({m.themeTag})
                  </div>
                  <div className="text-[13.5px] font-bold text-[#121417]">
                    {m.title}
                  </div>
                  <p className="text-[12px] text-[#475569] leading-snug">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. 5-Stage Workflow */}
          <div className="print-avoid-break space-y-2.5">
            <h4 className="text-[15px] font-bold text-[#121417]">
              3. How It Works — 5-Stage Governance Workflow
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {WORKFLOW_STAGES.map((s) => (
                <div
                  key={s.stageNumber}
                  className="rounded-xl border border-[#E5E7EB] p-3 space-y-1"
                >
                  <div className="text-[11px] font-bold text-[#047857]">
                    Stage {s.stageNumber}
                  </div>
                  <div className="text-[12.5px] font-bold text-[#121417] leading-snug">
                    {s.title}
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    {s.ownerLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Commercials Table Synthesis */}
          <div className="print-avoid-break space-y-2.5">
            <h4 className="text-[15px] font-bold text-[#121417]">
              4. Commercials &amp; Investment Summary ({values.currency})
            </h4>
            <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-[#121417] text-white font-semibold">
                    <th className="px-3.5 py-2.5">Workflow Stage</th>
                    <th className="px-3.5 py-2.5">Monthly Scope Included</th>
                    <th className="px-3.5 py-2.5">Planned Hours</th>
                    <th className="px-3.5 py-2.5">Package Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {PDF_COMMERCIAL_STAGES.map((r) => (
                    <tr key={r.stage}>
                      <td className="px-3.5 py-2 font-bold text-[#121417]">
                        {r.stage}
                      </td>
                      <td className="px-3.5 py-2 text-[#475569]">{r.scope}</td>
                      <td className="px-3.5 py-2 font-medium tabular-nums">
                        {String(values[r.hoursKey]).trim() || r.hoursFallback}
                      </td>
                      <td className="px-3.5 py-2 font-semibold tabular-nums">
                        {String(values[r.amountKey]).trim() || "[Insert Amount]"}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#ECFDF5] font-bold text-[#052E22]">
                    <td className="px-3.5 py-2.5">
                      Package Amount (1 Monthly Content Release)
                    </td>
                    <td className="px-3.5 py-2.5 font-medium text-[#065F46]">
                      Single monthly turnkey release
                    </td>
                    <td className="px-3.5 py-2.5 tabular-nums">
                      {totalHoursText}
                    </td>
                    <td className="px-3.5 py-2.5 tabular-nums">
                      {packageAmountText}
                    </td>
                  </tr>
                  <tr className="bg-[#121417] text-white font-bold">
                    <td className="px-3.5 py-2.5" colSpan={3}>
                      Total Annual Investment ({values.packagesCount} Packages —{" "}
                      {values.packagesCount === 12 ? "1/Month" : "2/Month"})
                    </td>
                    <td className="px-3.5 py-2.5 text-[#A7F3D0] tabular-nums">
                      {annualInvestmentText}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Project Assumptions */}
          <div className="print-avoid-break space-y-2.5">
            <h4 className="text-[15px] font-bold text-[#121417]">
              5. Project Assumptions &amp; IoM Payment Terms
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {PROJECT_ASSUMPTIONS.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-[#E5E7EB] p-3.5 space-y-1.5"
                >
                  <div className="text-[12.5px] font-bold text-[#121417]">
                    {a.title} ({a.badge})
                  </div>
                  <ul className="space-y-1 text-[11.5px] text-[#475569]">
                    {a.placeholderBullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
