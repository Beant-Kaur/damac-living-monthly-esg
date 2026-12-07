"use client";

import Image from "next/image";
import { FileDown, RotateCcw } from "lucide-react";
import {
  formatMoney,
  useCommercialFees,
} from "@/hooks/useCommercialFees";
import type { CommercialValues } from "@/types/proposal";

interface CommercialsTabProps {
  onOpenExecutivePdf: () => void;
}

interface CommercialStageSpec {
  id: string;
  stage: string;
  scope: string;
  hoursKey: keyof CommercialValues;
  hoursPlaceholder: string;
  amountKey: keyof CommercialValues;
  amountPlaceholder: string;
}

const COMMERCIAL_STAGES: CommercialStageSpec[] = [
  {
    id: "stage-1",
    stage: "Stage 01 · Ideation",
    scope: "Topic curation & alignment with DAMAC Community Managers",
    hoursKey: "stage1Hours",
    hoursPlaceholder: "[2 hrs]",
    amountKey: "stage1Amount",
    amountPlaceholder: "[Insert Amount]",
  },
  {
    id: "stage-2",
    stage: "Stage 02 · Asset Creation",
    scope: "Video, challenge, digest, or poll production & formatting",
    hoursKey: "stage2Hours",
    hoursPlaceholder: "[Insert hrs]",
    amountKey: "stage2Amount",
    amountPlaceholder: "[Insert Amount]",
  },
  {
    id: "stage-3",
    stage: "Stage 03 · Quality Gate",
    scope: "Corporate Communications review & revisions",
    hoursKey: "stage3Hours",
    hoursPlaceholder: "[Insert hrs]",
    amountKey: "stage3Amount",
    amountPlaceholder: "[Insert Amount]",
  },
  {
    id: "stage-4",
    stage: "Stage 04 · Marketing Review (If Necessary)",
    scope: "Optional design/brand alignment",
    hoursKey: "stage4Hours",
    hoursPlaceholder: "[Insert hrs]",
    amountKey: "stage4Amount",
    amountPlaceholder: "[Insert Amount]",
  },
  {
    id: "stage-5",
    stage: "Stage 05 · Live Release",
    scope: "App publishing handoff & monthly engagement summary",
    hoursKey: "stage5Hours",
    hoursPlaceholder: "[Insert hrs]",
    amountKey: "stage5Amount",
    amountPlaceholder: "[Insert Amount]",
  },
];

export function CommercialsTab({ onOpenExecutivePdf }: CommercialsTabProps) {
  const { values, totals, updateField, clearFields } = useCommercialFees();

  const packagePlaceholder =
    totals.stageSum !== null
      ? formatMoney(totals.stageSum, values.currency)
      : "[Insert Package Amount]";

  const annualDisplay =
    totals.annualTotal !== null
      ? formatMoney(totals.annualTotal, values.currency)
      : `[Package Amount × ${values.packagesCount}]`;

  const totalHoursDisplay =
    totals.totalHours !== null
      ? `${totals.totalHours % 1 === 0 ? totals.totalHours : totals.totalHours.toFixed(1)} hrs`
      : "[Total hrs]";

  const renderInput = (
    key: keyof CommercialValues,
    ariaLabel: string,
    placeholder: string,
    emphasized?: boolean
  ) => (
    <input
      type="text"
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={String(values[key])}
      onChange={(e) => updateField(key, e.target.value)}
      className={`w-full min-h-[44px] rounded-lg px-3 py-2 text-[16px] md:text-[13px] bg-[#FEF9EC] border border-[#C5A059]/65 text-[#121417] placeholder:text-[#70531C] focus:bg-white focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/30 transition-colors ${
        emphasized ? "font-semibold tabular-nums" : "font-medium tabular-nums"
      }`}
    />
  );

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
            Commercials &amp; Internal IoM Investment Schedule
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            Aligned with the 5 workflow stages. Enter Planned Hours and Package
            Amounts below, then choose 12 or 24 annual releases.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Currency Switcher */}
          <div
            role="group"
            aria-label="Currency"
            className="inline-flex rounded-xl bg-[#ECEEF1] p-1"
          >
            {(["AED", "USD"] as const).map((curr) => {
              const active = values.currency === curr;
              return (
                <button
                  key={curr}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("currency", curr)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-[12px] font-bold transition-colors ${
                    active
                      ? "bg-white text-[#121417] shadow-xs"
                      : "text-[#475569] hover:text-[#121417]"
                  }`}
                >
                  {curr}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={clearFields}
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-white border border-[#E5E7EB] px-3.5 py-2 text-[12.5px] font-semibold text-[#121417] hover:bg-[#F1F5F9] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Placeholders</span>
          </button>

          <button
            type="button"
            onClick={onOpenExecutivePdf}
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-xl bg-[#10B981] px-4 py-2 text-[12.5px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors"
          >
            <FileDown className="w-4 h-4" strokeWidth={2.2} />
            <span>Export Executive PDF Summary</span>
          </button>
        </div>
      </div>

      {/* Mobile Stacked Cards (< md) */}
      <div className="md:hidden space-y-3">
        {COMMERCIAL_STAGES.map((row) => (
          <div
            key={row.id}
            className="rounded-2xl bg-white border border-[#E5E7EB] p-4 space-y-3"
          >
            <div>
              <h2 className="text-[15px] font-bold text-[#121417]">
                {row.stage}
              </h2>
              <p className="mt-0.5 text-[13px] text-[#475569]">{row.scope}</p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-black/10">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#525C6B]">
                  Planned Hours
                </span>
                {renderInput(
                  row.hoursKey,
                  `${row.stage} Planned Hours`,
                  row.hoursPlaceholder,
                  false
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#525C6B]">
                  Package Amount ({values.currency})
                </span>
                {renderInput(
                  row.amountKey,
                  `${row.stage} Package Amount`,
                  row.amountPlaceholder,
                  true
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Mobile Package Amount Summary Card */}
        <div className="rounded-2xl bg-[#ECFDF5] border border-[#10B981]/50 p-4 space-y-3">
          <div>
            <h2 className="text-[15px] font-bold text-[#052E22]">
              Package Amount (1 Monthly Content Release)
            </h2>
            <p className="mt-0.5 text-[13px] text-[#065F46]">
              Total Planned Hours: <strong className="tabular-nums">{totalHoursDisplay}</strong>
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-[#052E22]">
              Package Amount ({values.currency})
            </span>
            <input
              type="text"
              aria-label="Single Monthly Package Amount"
              placeholder={packagePlaceholder}
              value={values.packageAmountOverride}
              onChange={(e) =>
                updateField("packageAmountOverride", e.target.value)
              }
              className="w-full min-h-[44px] rounded-lg px-3 py-2 text-[16px] bg-white border border-[#10B981] font-bold text-[#052E22] placeholder:text-[#047857] tabular-nums"
            />
          </div>
        </div>
      </div>

      {/* Desktop 4-Column Commercials Table (>= md) */}
      <div className="hidden md:block rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-[0_4px_16px_-6px_rgba(18,20,23,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#121417] text-white text-[13px] font-semibold">
                <th className="px-5 py-4">Workflow Stage</th>
                <th className="px-5 py-4">Monthly Scope Included</th>
                <th className="px-5 py-4 w-44">Planned Hours</th>
                <th className="px-5 py-4 w-56">
                  Package Amount ({values.currency})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-[13.5px]">
              {COMMERCIAL_STAGES.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-3.5 font-bold text-[#121417]">
                    {row.stage}
                  </td>
                  <td className="px-5 py-3.5 text-[#475569]">{row.scope}</td>
                  <td className="px-5 py-3.5">
                    {renderInput(
                      row.hoursKey,
                      `${row.stage} Planned Hours`,
                      row.hoursPlaceholder,
                      false
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    {renderInput(
                      row.amountKey,
                      `${row.stage} Package Amount`,
                      row.amountPlaceholder,
                      true
                    )}
                  </td>
                </tr>
              ))}

              {/* Row 6: Package Amount (1 Monthly Content Release) */}
              <tr className="bg-[#ECFDF5]">
                <td className="px-5 py-4 font-bold text-[#052E22]">
                  Package Amount (1 Monthly Content Release)
                </td>
                <td className="px-5 py-4 font-medium text-[#065F46]">
                  Combined single-month turnkey release
                </td>
                <td className="px-5 py-4 font-bold text-[#052E22] tabular-nums">
                  {totalHoursDisplay}
                </td>
                <td className="px-5 py-4">
                  <input
                    type="text"
                    aria-label="Single Monthly Package Amount"
                    placeholder={packagePlaceholder}
                    value={values.packageAmountOverride}
                    onChange={(e) =>
                      updateField("packageAmountOverride", e.target.value)
                    }
                    className="w-full min-h-[44px] rounded-lg bg-white border border-[#10B981] ring-1 ring-[#10B981]/25 px-3 py-2 text-[13px] font-bold text-[#052E22] placeholder:text-[#047857] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Number of Packages Multiplier & Annual Total */}
      <section
        aria-label="Number of Packages Multiplier"
        className="rounded-2xl bg-[#121417] text-white border border-[#242830] p-5 md:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
      >
        <div className="space-y-2">
          <div className="text-[12px] font-bold text-[#E8CF96]">
            Number of Packages Multiplier
          </div>
          <h2 className="text-[18px] md:text-[20px] font-bold text-white">
            Select Annual Content Frequency
          </h2>
          <p className="text-[13px] text-[#D4D7DD] max-w-xl">
            Multiply the 1-release Package Amount by 12 packages (1/month) or 24
            packages (2/month) to calculate Total Annual Investment.
          </p>

          <div
            role="group"
            aria-label="Select annual package volume"
            className="inline-flex flex-wrap gap-2 pt-1"
          >
            {[
              { count: 12 as const, label: "12 Packages (1/Month)" },
              { count: 24 as const, label: "24 Packages (2/Month)" },
            ].map((opt) => {
              const active = values.packagesCount === opt.count;
              return (
                <button
                  key={opt.count}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("packagesCount", opt.count)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-[13px] font-bold transition-colors ${
                    active
                      ? "bg-[#10B981] text-[#052E22]"
                      : "bg-white/10 border border-white/15 text-white hover:bg-white/15"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-white/10 border border-white/15 p-5 min-w-[260px] text-left lg:text-right space-y-1">
          <div className="text-[12px] font-semibold text-[#E8CF96]">
            Total Annual Investment ({values.packagesCount} Packages)
          </div>
          <div className="text-[24px] md:text-[28px] font-bold text-[#A7F3D0] tabular-nums">
            {annualDisplay}
          </div>
          <div className="text-[11.5px] text-[#D4D7DD]">
            {totals.packageAmount !== null
              ? `${formatMoney(totals.packageAmount, values.currency)} × ${values.packagesCount}`
              : "Auto-calculated once Package Amount is entered"}
          </div>
        </div>
      </section>

      {/* Closing Thank You Card */}
      <section
        aria-label="Closing slide"
        className="rounded-2xl bg-white border border-[#E5E7EB] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold tracking-[-0.02em] text-[#121417]">
            Thank you!
          </h2>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            DAMAC Living App: Monthly Sustainability Series • Internal IoM
            Budget Proposal
          </p>
        </div>

        <Image
          src="/damac-changemakers-logo.png"
          alt="DAMAC ChangeMakers"
          width={1024}
          height={341}
          className="h-10 w-auto object-contain select-none"
        />
      </section>
    </div>
  );
}
