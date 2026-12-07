"use client";

import Image from "next/image";
import {
  CalendarDays,
  CheckSquare,
  Compass,
  FileDown,
  FileSpreadsheet,
  GitBranch,
} from "lucide-react";
import type { ProposalTabId } from "@/types/proposal";

interface TopNavProps {
  activeTab: ProposalTabId;
  onSelectTab: (tab: ProposalTabId) => void;
  onOpenExecutivePdf: () => void;
}

const NAV_TABS: {
  id: ProposalTabId;
  label: string;
  Icon: typeof Compass;
}[] = [
  { id: "overview", label: "Overview", Icon: Compass },
  { id: "plan", label: "Editorial Plan", Icon: CalendarDays },
  { id: "workflow", label: "How It Works", Icon: GitBranch },
  { id: "commercials", label: "Commercials", Icon: FileSpreadsheet },
  { id: "assumptions", label: "Assumptions", Icon: CheckSquare },
];

export function TopNav({
  activeTab,
  onSelectTab,
  onOpenExecutivePdf,
}: TopNavProps) {
  return (
    <header className="no-print relative lg:sticky lg:top-0 z-30 w-full bg-white border-b border-[#E5E7EB] pt-[env(safe-area-inset-top)] shrink-0">
      <div className="max-w-[1260px] mx-auto px-3.5 sm:px-5 lg:px-6 min-h-16 py-2 flex items-center justify-between gap-2 xl:gap-4">
        {/* Left: Proposal Title */}
        <div className="min-w-0 lg:shrink-0">
          <div className="text-[11px] font-medium text-[#525C6B] leading-tight">
            DAMAC Living App
          </div>
          <div className="text-[13.5px] sm:text-[14.5px] xl:text-[16px] font-bold tracking-[-0.02em] text-[#121417] leading-tight lg:whitespace-nowrap">
            Monthly Sustainability Series
          </div>
        </div>

        {/* Center (lg+): Friendly Section Navigation Tabs */}
        <nav
          aria-label="Proposal sections"
          className="hidden lg:flex items-center gap-0.5 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-1 shrink-0"
        >
          {NAV_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-1 xl:gap-1.5 rounded-lg px-2 xl:px-3 py-2 text-[11.5px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#121417] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#121417] hover:bg-white"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 xl:w-4 xl:h-4 ${
                    isActive ? "text-[#10B981]" : "text-[#475569]"
                  }`}
                  strokeWidth={2}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Executive PDF Export + Unobstructed DAMAC ChangeMakers Logo */}
        <div className="flex items-center gap-2 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExecutivePdf}
            aria-label="Export Executive PDF Summary"
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-[#ECFDF5] border border-[#10B981]/40 px-3 xl:px-3.5 py-2 text-[11.5px] xl:text-[12px] font-bold text-[#065F46] hover:bg-[#D1FAE5] transition-colors whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5 text-[#047857] shrink-0" strokeWidth={2.2} />
            <span className="xl:hidden">PDF</span>
            <span className="hidden xl:inline 2xl:hidden">Executive PDF</span>
            <span className="hidden 2xl:inline">Export Executive PDF Summary</span>
          </button>

          <div className="pl-2 xl:pl-3 border-l border-[#E5E7EB] flex items-center shrink-0">
            <Image
              src="/damac-changemakers-logo.png"
              alt="DAMAC ChangeMakers"
              width={1024}
              height={341}
              priority
              className="h-7 xl:h-8 w-auto object-contain select-none"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
