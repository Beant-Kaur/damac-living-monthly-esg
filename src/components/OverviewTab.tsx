"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  ESG_PILLARS,
  HERO_CONTENT,
  STRATEGIC_IMPERATIVE,
} from "@/data/proposal-data";
import type { ProposalTabId, WeekNumber } from "@/types/proposal";

interface OverviewTabProps {
  onOpenWeeklyPlan: (week?: WeekNumber) => void;
  onNavigateTab: (tab: ProposalTabId) => void;
}

export function OverviewTab({
  onOpenWeeklyPlan,
  onNavigateTab,
}: OverviewTabProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(
    ESG_PILLARS[0].id
  );

  const selectedPillar =
    ESG_PILLARS.find((p) => p.id === selectedPillarId) ?? ESG_PILLARS[0];

  // Build 8 equal SVG segments around a circle for the 360° Resident ESG Ecosystem wheel
  const wheelSlices = ESG_PILLARS.map((pillar, index) => {
    const active = pillar.id === selectedPillar.id;
    const startDeg = index * 45 - 87.5;
    const endDeg = startDeg + 40;
    const midDeg = (startDeg + endDeg) / 2;
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const outerR = active ? 96 : 91;
    const innerR = 46;
    const labelR = (outerR + innerR) / 2;
    const cx = 100;
    const cy = 100;

    const x1 = cx + outerR * Math.cos(toRad(startDeg));
    const y1 = cy + outerR * Math.sin(toRad(startDeg));
    const x2 = cx + outerR * Math.cos(toRad(endDeg));
    const y2 = cy + outerR * Math.sin(toRad(endDeg));
    const x3 = cx + innerR * Math.cos(toRad(endDeg));
    const y3 = cy + innerR * Math.sin(toRad(endDeg));
    const x4 = cx + innerR * Math.cos(toRad(startDeg));
    const y4 = cy + innerR * Math.sin(toRad(startDeg));
    const labelX = cx + labelR * Math.cos(toRad(midDeg));
    const labelY = cy + labelR * Math.sin(toRad(midDeg));

    const d = `M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`;
    return { pillar, active, d, labelX, labelY };
  });

  // Paint inactive slices first and active slice last so neighboring white borders never clip #C5A059
  const orderedWheelSlices = [
    ...wheelSlices.filter((s) => !s.active),
    ...wheelSlices.filter((s) => s.active),
  ];

  return (
    <div className="space-y-8 animate-view-in">
      {/* Mobile & Tablet Clean Logo Strip (on lg+ laptops it sits in TopNav) */}
      <div className="lg:hidden -mx-4 md:-mx-6 -mt-4 md:-mt-7 bg-white px-4 py-2.5 flex items-center justify-center border-b border-[#E5E7EB]">
        <Image
          src="/damac-changemakers-logo.png"
          alt="DAMAC ChangeMakers"
          width={1024}
          height={341}
          priority
          className="h-9 w-auto object-contain select-none"
        />
      </div>

      {/* Slide 01: Hero Banner */}
      <section
        aria-label="Proposal overview hero"
        className="rounded-3xl bg-[#121417] text-white overflow-hidden border border-[#242830] shadow-[0_14px_34px_-12px_rgba(18,20,23,0.45)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h1 className="text-[26px] md:text-[34px] font-bold tracking-[-0.025em] leading-tight text-white">
                {HERO_CONTENT.title}
              </h1>
              <p className="text-[14.5px] md:text-[15.5px] leading-relaxed text-[#D4D7DD] max-w-xl">
                {HERO_CONTENT.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenWeeklyPlan(1)}
                className="inline-flex items-center gap-2 min-h-[46px] rounded-xl bg-[#10B981] px-5 py-2.5 text-[14px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors active:scale-[0.98]"
              >
                <span>Explore Week 1–4 Plan</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab("workflow")}
                className="inline-flex items-center gap-2 min-h-[46px] rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/15 transition-colors"
              >
                <span>See Joint Operating Model</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-[300px] bg-[#121417] overflow-hidden">
            <Image
              src="/ppt-hero.png"
              alt="Sustainable DAMAC residential community with clean energy and greenery"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Slide 03: Strategic Imperative — Problem Statement & Proposed Solution */}
      <section aria-label="Strategic Imperative" className="space-y-4">
        <div>
          <h2 className="text-[19px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
            Strategic Imperative: Problem Statement &amp; Proposed Solution
          </h2>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            Why bringing monthly ESG stories into the DAMAC Living App matters
            for 100K+ residents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Problem Card */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h3 className="text-[18px] font-bold text-[#121417]">
                {STRATEGIC_IMPERATIVE.problem.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#475569]">
                {STRATEGIC_IMPERATIVE.problem.description}
              </p>
            </div>

            <ul className="space-y-2.5 pt-2 border-t border-[#F1F5F9]">
              {STRATEGIC_IMPERATIVE.problem.bullets.map((item) => (
                <li key={item.label} className="text-[12.5px] leading-snug">
                  <span className="font-bold text-[#121417]">
                    {item.label}:{" "}
                  </span>
                  <span className="text-[#475569]">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Proposed Solution Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#ECFDF5] border border-[#10B981]/35 p-5 md:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <h3 className="text-[18px] font-bold text-[#052E22]">
                {STRATEGIC_IMPERATIVE.solution.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-[#065F46]">
                {STRATEGIC_IMPERATIVE.solution.description}
              </p>
            </div>

            <ul className="space-y-2.5 pt-2 border-t border-[#10B981]/20">
              {STRATEGIC_IMPERATIVE.solution.bullets.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2 text-[12.5px] leading-snug text-[#065F46]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                    strokeWidth={2.2}
                  />
                  <span>
                    <strong className="font-bold text-[#052E22]">
                      {item.label}:{" "}
                    </strong>
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Slide 03 Community Photograph */}
          <div className="lg:col-span-3 relative min-h-[220px] rounded-2xl overflow-hidden border border-[#E5E7EB]">
            <Image
              src="/ppt-community.jpg"
              alt="Green landscaped residential courtyard with solar rooftops in Dubai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Slide 04: ESG Engagement Wheel — Eight Core Community ESG Pillars */}
      <section aria-label="ESG Engagement Wheel" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-[19px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
              ESG Engagement Wheel: Eight Core Community ESG Pillars
            </h2>
            <p className="mt-1 text-[13.5px] text-[#525C6B]">
              Click any pillar to see its focus and which week in the monthly
              plan covers it.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Interactive 360° Resident ESG Ecosystem Wheel */}
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
            <svg
              viewBox="0 0 200 200"
              className="w-56 h-56 select-none"
              role="group"
              aria-label="360-degree Resident ESG Ecosystem wheel"
            >
              {orderedWheelSlices.map(
                ({ pillar, active, d, labelX, labelY }) => (
                  <g
                    key={pillar.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${pillar.number} ${pillar.title}`}
                    aria-pressed={active}
                    onClick={() => setSelectedPillarId(pillar.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPillarId(pillar.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-[#C5A059]"
                  >
                    <path
                      d={d}
                      fill={pillar.color}
                      stroke={active ? "#C5A059" : "#FFFFFF"}
                      strokeWidth={active ? 3.5 : 2}
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#FFFFFF"
                      className="pointer-events-none text-[10px] font-bold"
                    >
                      {pillar.number}
                    </text>
                  </g>
                )
              )}
              <circle
                cx="100"
                cy="100"
                r="38"
                fill="#121417"
                stroke="#C5A059"
                strokeWidth="2"
              />
              <circle cx="100" cy="100" r="14" fill="#10B981" />
            </svg>

            <div className="rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-3.5 w-full max-w-xs space-y-2">
              <div className="text-[12px] font-bold text-[#8A6A28]">
                360° Resident ESG Ecosystem
              </div>
              <div className="text-[15px] font-bold text-[#121417]">
                {selectedPillar.number} · {selectedPillar.title}
              </div>
              <p className="text-[12.5px] text-[#475569]">
                {selectedPillar.summary}
              </p>
              <button
                type="button"
                onClick={() => onOpenWeeklyPlan(selectedPillar.linkedWeek)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#121417] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#1E2229] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                <span>View in {selectedPillar.linkedWeekTitle}</span>
              </button>
            </div>
          </div>

          {/* 8 Pillar Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ESG_PILLARS.map((pillar) => {
              const active = pillar.id === selectedPillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillarId(pillar.id)}
                  aria-pressed={active}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? "bg-[#ECFDF5] border-[#10B981] shadow-xs"
                      : "bg-[#F8F9FA] border-[#E5E7EB] hover:border-[#CBD5E1]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[14px] font-bold ${
                        active ? "text-[#065F46]" : "text-[#121417]"
                      }`}
                    >
                      {pillar.title}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: pillar.color }}
                    />
                  </div>
                  <p
                    className={`mt-1 text-[12.5px] leading-snug ${
                      active ? "text-[#047857]" : "text-[#525C6B]"
                    }`}
                  >
                    {pillar.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
