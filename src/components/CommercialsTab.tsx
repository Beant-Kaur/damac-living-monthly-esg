"use client";

import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { useCommercialFees } from "@/hooks/useCommercialFees";
import type { CommercialValues } from "@/types/proposal";

interface CommercialRowSpec {
  id: string;
  component: string;
  scope: string;
  fixedFrequency?: string;
  frequencyField?: {
    key: keyof CommercialValues;
    ariaLabel: string;
    placeholder: string;
  };
  investmentField: {
    key: keyof CommercialValues;
    ariaLabel: string;
    placeholder: string;
  };
  isTotal?: boolean;
}

const COMMERCIAL_ROWS: CommercialRowSpec[] = [
  {
    id: "core",
    component: "Core Monthly Activation",
    scope: "1 Video, Game, Survey, or Infographic",
    fixedFrequency: "Monthly (12/yr)",
    investmentField: {
      key: "coreInvestment",
      ariaLabel: "Core Monthly Activation Investment",
      placeholder: "[Insert Monthly Fee]",
    },
  },
  {
    id: "research",
    component: "ESG Research & Copy",
    scope: "UAE/GCC Curation & ChangeMakers Messaging",
    frequencyField: {
      key: "researchFrequency",
      ariaLabel: "ESG Research and Copy Frequency",
      placeholder: "[Insert]",
    },
    investmentField: {
      key: "researchInvestment",
      ariaLabel: "ESG Research and Copy Investment",
      placeholder: "[Insert]",
    },
  },
  {
    id: "formatting",
    component: "App Formatting & Revisions",
    scope: "Custom DAMAC Living App Specs",
    frequencyField: {
      key: "formattingFrequency",
      ariaLabel: "App Formatting and Revisions Frequency",
      placeholder: "[Insert]",
    },
    investmentField: {
      key: "formattingInvestment",
      ariaLabel: "App Formatting and Revisions Investment",
      placeholder: "[Insert]",
    },
  },
  {
    id: "annual",
    component: "Annual Partnership Total",
    scope: "Full 12-Month Turnkey Program",
    fixedFrequency: "12 Months",
    investmentField: {
      key: "annualInvestment",
      ariaLabel: "Annual Partnership Total Investment",
      placeholder: "[Insert Annual Total]",
    },
    isTotal: true,
  },
];

export function CommercialsTab() {
  const { values, updateField, clearFields } = useCommercialFees();

  const renderInput = (
    field: {
      key: keyof CommercialValues;
      ariaLabel: string;
      placeholder: string;
    },
    isTotal?: boolean,
    emphasized?: boolean
  ) => (
    <input
      type="text"
      aria-label={field.ariaLabel}
      placeholder={field.placeholder}
      value={values[field.key]}
      onChange={(e) => updateField(field.key, e.target.value)}
      className={`w-full min-h-[44px] rounded-lg px-3 py-2 text-[16px] md:text-[13px] transition-colors ${
        isTotal
          ? "bg-white border border-[#10B981] ring-1 ring-[#10B981]/25 font-bold text-[#052E22] placeholder:text-[#047857] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
          : "bg-[#FEF9EC] border border-[#C5A059]/65 text-[#121417] placeholder:text-[#70531C] focus:bg-white focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/30"
      } ${emphasized ? "font-semibold tabular-nums" : "font-medium"}`}
    />
  );

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
            Economics &amp; Commercials: Commercial Proposal &amp; Investment
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            Click any highlighted gold-tinted field below to type AED or USD
            figures for your presentation.
          </p>
        </div>

        <button
          type="button"
          onClick={clearFields}
          className="inline-flex items-center gap-1.5 min-h-[44px] self-start sm:self-auto rounded-xl bg-white border border-[#E5E7EB] px-4 py-2 text-[12.5px] font-semibold text-[#121417] hover:bg-[#F1F5F9] transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Placeholders</span>
        </button>
      </div>

      {/* Mobile Stacked Card Layout (< md): All editable fields fit without horizontal scrolling */}
      <div className="md:hidden space-y-3">
        {COMMERCIAL_ROWS.map((row) => (
          <div
            key={row.id}
            className={`rounded-2xl border p-4 space-y-3 ${
              row.isTotal
                ? "bg-[#ECFDF5] border-[#10B981]/50"
                : "bg-white border-[#E5E7EB]"
            }`}
          >
            <div>
              <h2
                className={`text-[15px] font-bold ${
                  row.isTotal ? "text-[#052E22]" : "text-[#121417]"
                }`}
              >
                {row.component}
              </h2>
              <p
                className={`mt-0.5 text-[13px] ${
                  row.isTotal ? "text-[#065F46]" : "text-[#475569]"
                }`}
              >
                {row.scope}
              </p>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-black/10">
              <div className="flex flex-col gap-1">
                <span
                  className={`text-[12px] font-semibold ${
                    row.isTotal ? "text-[#052E22]" : "text-[#525C6B]"
                  }`}
                >
                  Frequency
                </span>
                {row.frequencyField ? (
                  renderInput(row.frequencyField, row.isTotal, false)
                ) : (
                  <div
                    className={`text-[13.5px] font-semibold ${
                      row.isTotal ? "text-[#052E22]" : "text-[#121417]"
                    }`}
                  >
                    {row.fixedFrequency}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <span
                  className={`text-[12px] font-semibold ${
                    row.isTotal ? "text-[#052E22]" : "text-[#525C6B]"
                  }`}
                >
                  Investment (AED / USD)
                </span>
                {renderInput(row.investmentField, row.isTotal, true)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Slide 07 Proposal Table (>= md) */}
      <div className="hidden md:block rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-[0_4px_16px_-6px_rgba(18,20,23,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#121417] text-white text-[13px] font-semibold">
                <th className="px-5 py-4">Package Component</th>
                <th className="px-5 py-4">Monthly Scope Included</th>
                <th className="px-5 py-4">Frequency</th>
                <th className="px-5 py-4">Investment (AED / USD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-[13.5px]">
              {COMMERCIAL_ROWS.map((row) => (
                <tr
                  key={row.id}
                  className={row.isTotal ? "bg-[#ECFDF5]" : undefined}
                >
                  <td
                    className={`px-5 py-4 font-bold ${
                      row.isTotal ? "text-[#052E22]" : "text-[#121417]"
                    }`}
                  >
                    {row.component}
                  </td>
                  <td
                    className={`px-5 py-4 ${
                      row.isTotal
                        ? "font-medium text-[#065F46]"
                        : "text-[#475569]"
                    }`}
                  >
                    {row.scope}
                  </td>
                  <td
                    className={`px-5 py-4 ${
                      row.isTotal
                        ? "font-bold text-[#052E22]"
                        : "font-medium text-[#121417]"
                    }`}
                  >
                    {row.frequencyField
                      ? renderInput(row.frequencyField, row.isTotal, false)
                      : row.fixedFrequency}
                  </td>
                  <td className="px-5 py-4">
                    {renderInput(row.investmentField, row.isTotal, true)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide 08: Closing Thank You Card */}
      <section
        aria-label="Closing slide"
        className="rounded-2xl bg-white border border-[#E5E7EB] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold tracking-[-0.02em] text-[#121417]">
            Thank you!
          </h2>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            DAMAC Living App: Monthly ESG Series • 12-Month Turnkey Proposal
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
