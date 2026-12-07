"use client";

import { useState } from "react";
import { CheckCircle2, Compass, Users } from "lucide-react";
import { TEAM_OWNERSHIP_CARDS, WORKFLOW_STAGES } from "@/data/proposal-data";

type RoleFilter = "all" | "sustainability" | "damac";

export function OperatingModelTab() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  const visibleStages = WORKFLOW_STAGES.filter((stage) => {
    if (roleFilter === "all") return true;
    return stage.teamRoleKey === roleFilter;
  });

  return (
    <div className="space-y-6 animate-view-in">
      {/* Header & Role Filter */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-[20px] md:text-[24px] font-bold tracking-[-0.02em] text-[#121417]">
            How It Works: 5-Stage Monthly Workflow
          </h1>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            How the DAMAC Sustainability Team, Community Managers, Corporate
            Communications, and Marketing bring each monthly story to DAMAC
            residents.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter by team"
          className="inline-flex flex-wrap sm:flex-nowrap rounded-xl bg-[#ECEEF1] p-1 self-start shrink-0"
        >
          {[
            { id: "all", label: "All 5 Stages" },
            { id: "sustainability", label: "Sustainability Team" },
            { id: "damac", label: "Comms & Marketing" },
          ].map((btn) => {
            const active = roleFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRoleFilter(btn.id as RoleFilter)}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors ${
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

      {/* 5 Connected Workflow Stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
        {visibleStages.map((stage) => {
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
              className={`rounded-2xl border p-4.5 flex flex-col justify-between gap-4 ${cardSurface}`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`flex items-center justify-center w-7 h-7 rounded-lg text-[11px] font-bold tabular-nums shrink-0 mt-0.5 ${badgeSurface}`}
                    >
                      {stage.stageNumber}
                    </span>
                    <h2 className="text-[15.5px] font-bold text-[#121417] leading-snug">
                      {stage.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {stage.optional && (
                    <span className="inline-flex rounded-full bg-white border border-[#C5A059]/60 px-2.5 py-0.5 text-[10.5px] font-bold text-[#8A6A28]">
                      Optional Review
                    </span>
                  )}
                </div>

                <p className="text-[12.5px] text-[#475569] leading-relaxed">
                  {stage.overview}
                </p>
              </div>

              <div
                className={`rounded-xl p-3 text-[12px] leading-snug border ${
                  stage.teamRoleKey === "sustainability"
                    ? "bg-[#ECFDF5] border-[#10B981]/30 text-[#065F46] font-medium"
                    : "bg-white border-[#C5A059]/45 text-[#121417] font-semibold"
                }`}
              >
                {stage.ownerLabel}
              </div>
            </article>
          );
        })}
      </div>

      {/* 2-Column Team Ownership Breakdown */}
      <section
        aria-label="Team ownership breakdown"
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {TEAM_OWNERSHIP_CARDS.map((card) => {
          const isEmerald = card.tone === "emerald";
          return (
            <div
              key={card.id}
              className={`rounded-2xl border p-5 md:p-6 space-y-2.5 ${
                isEmerald
                  ? "bg-[#ECFDF5] border-[#10B981]/35"
                  : "bg-white border-[#E5E7EB]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
                    isEmerald
                      ? "bg-[#10B981] text-[#052E22]"
                      : "bg-[#121417] text-white"
                  }`}
                >
                  {isEmerald ? (
                    <Compass className="w-4 h-4" />
                  ) : (
                    <Users className="w-4 h-4" />
                  )}
                </span>
                <h2
                  className={`text-[16px] font-bold ${
                    isEmerald ? "text-[#052E22]" : "text-[#121417]"
                  }`}
                >
                  {card.title}
                </h2>
              </div>

              <p
                className={`text-[13.5px] leading-relaxed ${
                  isEmerald ? "text-[#065F46]" : "text-[#475569]"
                }`}
              >
                {card.summary}
              </p>

              <div
                className={`flex items-center gap-1.5 text-[12px] font-semibold pt-1 ${
                  isEmerald ? "text-[#047857]" : "text-[#525C6B]"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isEmerald
                    ? "End-to-end production & monthly tracking"
                    : "Visual brand specs, governance sign-off & app release"}
                </span>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
