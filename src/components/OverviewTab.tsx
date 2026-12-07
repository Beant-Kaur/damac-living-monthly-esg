"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Globe,
  HeartHandshake,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sun,
  Zap,
} from "lucide-react";
import {
  HERO_CONTENT,
  SUSTAINABILITY_PILLARS,
  WHY_IT_MATTERS,
} from "@/data/proposal-data";
import type {
  EditorialMonthNumber,
  ProposalTabId,
  SustainabilityPillar,
} from "@/types/proposal";

interface OverviewTabProps {
  onOpenEditorialMonth: (month?: EditorialMonthNumber) => void;
  onNavigateTab: (tab: ProposalTabId) => void;
}

const PILLAR_ICONS: Record<SustainabilityPillar["iconName"], typeof Leaf> = {
  recycle: Recycle,
  leaf: Leaf,
  heart: HeartHandshake,
  shield: ShieldCheck,
  car: Car,
  sun: Sun,
  zap: Zap,
  globe: Globe,
};

export function OverviewTab({
  onOpenEditorialMonth,
  onNavigateTab,
}: OverviewTabProps) {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [selectedPillarId, setSelectedPillarId] = useState<string>(
    SUSTAINABILITY_PILLARS[0].id
  );

  const activePhoto =
    HERO_CONTENT.photos[selectedPhotoIdx] ?? HERO_CONTENT.photos[0];
  const selectedPillar =
    SUSTAINABILITY_PILLARS.find((p) => p.id === selectedPillarId) ??
    SUSTAINABILITY_PILLARS[0];

  // Build 8 equal SVG segments with centered crisp icon coordinates
  const wheelSlices = SUSTAINABILITY_PILLARS.map((pillar, index) => {
    const active = pillar.id === selectedPillar.id;
    const startDeg = index * 45 - 87.5;
    const endDeg = startDeg + 40;
    const midDeg = (startDeg + endDeg) / 2;
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const outerR = active ? 96 : 91;
    const innerR = 45;
    const iconR = (outerR + innerR) / 2;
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
    const iconX = cx + iconR * Math.cos(toRad(midDeg));
    const iconY = cy + iconR * Math.sin(toRad(midDeg));

    const d = `M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`;
    return { pillar, active, d, iconX, iconY };
  });

  // Paint inactive slices first and active slice last so neighboring white borders never clip #C5A059
  const orderedWheelSlices = [
    ...wheelSlices.filter((s) => !s.active),
    ...wheelSlices.filter((s) => s.active),
  ];

  const SelectedPillarIcon = PILLAR_ICONS[selectedPillar.iconName];

  return (
    <div className="space-y-8 animate-view-in">
      {/* Hero Banner: Focused Headline, Clear Purpose ("The Why"), & Real DAMAC Greenery Showcase */}
      <section
        aria-label="Proposal overview hero"
        className="rounded-3xl bg-[#121417] text-white overflow-hidden border border-[#242830] shadow-[0_14px_34px_-12px_rgba(18,20,23,0.45)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 md:p-9 flex flex-col justify-center space-y-4">
            <h1 className="text-[26px] md:text-[34px] font-bold tracking-[-0.025em] leading-tight text-white">
              {HERO_CONTENT.title}
            </h1>
            <p className="text-[14.5px] md:text-[15.5px] leading-relaxed text-[#D4D7DD] max-w-xl">
              {HERO_CONTENT.subtitle}
            </p>
          </div>

          {/* Right Panel: Real DAMAC Hills & Lagoons Community Photography Showcase */}
          <div className="lg:col-span-6 flex flex-col bg-[#181B20] border-t lg:border-t-0 lg:border-l border-[#242830]">
            <div className="relative aspect-16/10 w-full flex-1 min-h-[220px] overflow-hidden bg-[#121417]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                priority
                className="object-cover transition-opacity duration-300"
              />
            </div>

            <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-[#121417]/95 border-t border-[#242830]">
              <span className="text-[12.5px] font-medium text-[#E8CF96]">
                {HERO_CONTENT.caption}
              </span>

              <div
                role="group"
                aria-label="Select DAMAC community photograph"
                className="inline-flex items-center gap-1.5"
              >
                {HERO_CONTENT.photos.map((photo, idx) => {
                  const active = idx === selectedPhotoIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedPhotoIdx(idx)}
                      aria-pressed={active}
                      className={`min-h-[44px] md:min-h-[38px] rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                        active
                          ? "bg-[#10B981] text-[#052E22]"
                          : "bg-white/10 text-[#D4D7DD] hover:bg-white/15"
                      }`}
                    >
                      {photo.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Proposed Solution — Concise & Plain Language */}
      <section aria-label="Why bringing sustainability stories matters" className="space-y-4">
        <h2 className="text-[19px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
          {WHY_IT_MATTERS.sectionTitle}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* The Problem */}
          <div className="rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-6 space-y-4">
            <h3 className="text-[18px] font-bold text-[#121417]">
              {WHY_IT_MATTERS.problem.title}
            </h3>

            <ul className="space-y-3 pt-2 border-t border-[#F1F5F9]">
              {WHY_IT_MATTERS.problem.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#475569]"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#121417] mt-2 shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Proposed Solution */}
          <div className="rounded-2xl bg-[#ECFDF5] border border-[#10B981]/35 p-5 md:p-6 space-y-4">
            <h3 className="text-[18px] font-bold text-[#052E22]">
              {WHY_IT_MATTERS.solution.title}
            </h3>

            <ul className="space-y-3 pt-2 border-t border-[#10B981]/20">
              {WHY_IT_MATTERS.solution.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#065F46]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#047857] shrink-0 mt-1"
                    strokeWidth={2.2}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sustainability Engagement Wheel — Eight Core Community Pillars */}
      <section aria-label="Sustainability Engagement Wheel" className="space-y-4">
        <div>
          <h2 className="text-[19px] md:text-[22px] font-bold tracking-[-0.02em] text-[#121417]">
            Sustainability Engagement Wheel: Eight Core Community Pillars
          </h2>
          <p className="mt-1 text-[13.5px] text-[#525C6B]">
            Click any wheel icon or pillar card to explore its topic inside our
            4-month editorial plan.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#E5E7EB] p-5 md:p-7 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Interactive 360° Resident Sustainability Wheel */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <svg
                viewBox="0 0 200 200"
                className="w-60 h-60 select-none"
                role="group"
                aria-label="360-degree Resident Sustainability Ecosystem wheel"
              >
                {orderedWheelSlices.map(
                  ({ pillar, active, d, iconX, iconY }) => {
                    const SliceIcon = PILLAR_ICONS[pillar.iconName];
                    return (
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
                        <SliceIcon
                          x={iconX - 8.5}
                          y={iconY - 8.5}
                          width={17}
                          height={17}
                          color="#FFFFFF"
                          strokeWidth={2.1}
                          className="pointer-events-none"
                        />
                      </g>
                    );
                  }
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
                  360° Resident Sustainability Ecosystem
                </div>
                <div className="flex items-center justify-center gap-1.5 text-[15px] font-bold text-[#121417]">
                  <SelectedPillarIcon
                    className="w-4 h-4 text-[#047857] shrink-0"
                    strokeWidth={2.2}
                  />
                  <span>
                    {selectedPillar.number} · {selectedPillar.title}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#475569]">
                  {selectedPillar.summary}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEditorialMonth(selectedPillar.linkedMonth)
                  }
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#121417] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#1E2229] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>View in {selectedPillar.linkedMonthTitle}</span>
                </button>
              </div>
            </div>

            {/* 8 Pillar Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUSTAINABILITY_PILLARS.map((pillar) => {
                const active = pillar.id === selectedPillar.id;
                const CardIcon = PILLAR_ICONS[pillar.iconName];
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
                        className="flex items-center justify-center w-7 h-7 rounded-lg shrink-0 text-white"
                        style={{ backgroundColor: pillar.color }}
                      >
                        <CardIcon className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </span>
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

          {/* Two Quick-Navigation Buttons Placed Directly Below the Wheel */}
          <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenEditorialMonth(1)}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#10B981] px-5 py-2.5 text-[14px] font-bold text-[#052E22] hover:bg-[#34D399] transition-colors active:scale-[0.98]"
            >
              <span>Explore Editorial Plan</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab("workflow")}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#121417] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1E2229] transition-colors"
            >
              <span>See How It Works</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
