"use client";

import { useState } from "react";
import { CheckCircle2, Compass, ShieldCheck, Users } from "lucide-react";
import { WORKFLOW_STAGES } from "@/data/proposal-data";

type RoleFilter = "all" | "innova" | "damac";

export function OperatingModelTab() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header & Role Filter */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
            Joint Operating Model: Integrated Workflow &amp; Team Coordination
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            How the Innova Team and DAMAC Team take each monthly ESG theme from
            idea to 100K+ resident feeds.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter by team"
          className="inline-flex rounded-xl bg-[#ECEEF1] p-1 self-start"
        >
          {[
            { id: "all", label: "All Steps" },
            { id: "innova", label: "Innova Team" },
            { id: "damac", label: "DAMAC Team" },
          ].map((btn) => {
            const active = roleFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRoleFilter(btn.id as RoleFilter)}
                className={`min-h-[44px] rounded-lg px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? "bg-white text-[#121417] shadow-xs"
                    : "text-[#475569] hover:text-[#121417]"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Team Responsibility Legend (from Slide 06) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl bg-white border border-[#E5E7EB] p-4 flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#ECFDF5] text-[#047857] shrink-0">
            <Compass className="w-4 h-4" />
          </span>
          <div className="text-[13px]">
            <strong className="font-bold text-[#121417]">Innova Team:</strong>{" "}
            <span className="text-[#475569]">
              Strategy, creation &amp; tracking
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#E5E7EB] p-4 flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#FEF9EC] text-[#8A6A28] shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div className="text-[13px]">
            <strong className="font-bold text-[#121417]">Joint Gate:</strong>{" "}
            <span className="text-[#475569]">
              Monthly alignment &amp; sign-off
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#E5E7EB] p-4 flex items-center gap-3">
          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#F1F5F9] text-[#121417] shrink-0">
            <Users className="w-4 h-4" />
          </span>
          <div className="text-[13px]">
            <strong className="font-bold text-[#121417]">DAMAC Team:</strong>{" "}
            <span className="text-[#475569]">
              Approval &amp; 100K+ app release
            </span>
          </div>
        </div>
      </div>

      {/* 4 Workflow Stages (Slide 06) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {WORKFLOW_STAGES.map((stage) => {
          const cardSurface =
            stage.accent === "gold"
              ? "bg-[#FEF9EC] border-[#C5A059]/60"
              : stage.accent === "charcoal"
              ? "bg-[#F8F9FA] border-[#121417]/20"
              : "bg-white border-[#E5E7EB]";
          const badgeSurface =
            stage.accent === "gold"
              ? "bg-[#241F17] text-[#E8CF96]"
              : stage.accent === "charcoal"
              ? "bg-[#121417] text-white"
              : "bg-[#ECFDF5] text-[#047857]";
          return (
            <article
              key={stage.stageNumber}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${cardSurface}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`flex items-center justify-center w-7 h-7 rounded-lg text-[11px] font-bold tabular-nums shrink-0 mt-0.5 ${badgeSurface}`}
                  >
                    {stage.stageNumber}
                  </span>
                  <h2 className="text-[17px] font-bold text-[#121417] leading-snug">
                    {stage.stageCode} — {stage.title}
                  </h2>
                </div>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  {stage.overview}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-black/10">
                {(roleFilter === "all" || roleFilter === "innova") && (
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#10B981]/30 p-3 text-[12.5px] text-[#065F46] flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                      strokeWidth={2.2}
                    />
                    <span>{stage.innovaAction}</span>
                  </div>
                )}

                {(roleFilter === "all" || roleFilter === "damac") && (
                  <div className="rounded-xl bg-[#121417] p-3 text-[12.5px] text-[#EAECEF]">
                    {stage.damacAction}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
