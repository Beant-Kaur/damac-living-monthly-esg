"use client";

import { CheckSquare } from "lucide-react";
import { PROJECT_ASSUMPTIONS_PLACEHOLDER } from "@/data/proposal-data";

export function AssumptionsTab() {
  return (
    <div className="space-y-6 animate-view-in">
      <div>
        <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
          Assumptions
        </h1>
      </div>

      <section
        aria-label="Project assumptions placeholder"
        className="rounded-2xl bg-white border border-[#E5E7EB] p-8 md:p-12 text-center space-y-3"
      >
        <div className="mx-auto flex items-center justify-center w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#10B981]/30 text-[#047857]">
          <CheckSquare className="w-5 h-5" strokeWidth={2} />
        </div>
        <h2 className="text-[17px] font-bold text-[#121417]">
          Project Assumptions
        </h2>
        <p className="text-[14px] text-[#525C6B] max-w-md mx-auto leading-relaxed">
          {PROJECT_ASSUMPTIONS_PLACEHOLDER}
        </p>
      </section>
    </div>
  );
}
