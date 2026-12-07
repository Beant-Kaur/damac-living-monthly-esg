"use client";

import Image from "next/image";
import {
  CalendarDays,
  CheckSquare,
  Compass,
  FileSpreadsheet,
  GitBranch,
} from "lucide-react";
import type { ProposalTabId } from "@/types/proposal";

interface TopNavProps {
  activeTab: ProposalTabId;
  onSelectTab: (tab: ProposalTabId) => void;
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
];

export function TopNav({ activeTab, onSelectTab }: TopNavProps) {
  const isAssumptionsActive = activeTab === "assumptions";

  return (
    <header className="relative lg:sticky lg:top-0 z-30 w-full bg-white border-b border-[#E5E7EB] pt-[env(safe-area-inset-top)] shrink-0">
      <div className="max-w-[1260px] mx-auto px-3 sm:px-5 lg:px-6 min-h-16 py-2 flex items-center justify-between gap-2 xl:gap-4">
        {/* Top-Left: Unobstructed DAMAC ChangeMakers Logo + Brand Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 lg:shrink-0">
          <div className="flex items-center pr-2 sm:pr-3 border-r border-[#E5E7EB] shrink-0">
            <Image
              src="/damac-changemakers-logo.png"
              alt="DAMAC ChangeMakers"
              width={1024}
              height={341}
              priority
              className="h-6 sm:h-8 w-auto object-contain select-none"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[10.5px] sm:text-[11px] font-medium text-[#525C6B] leading-tight">
              DAMAC Living App
            </div>
            <div className="text-[12.5px] sm:text-[14.5px] xl:text-[15.5px] font-bold tracking-[-0.02em] text-[#121417] leading-tight lg:whitespace-nowrap">
              Monthly Sustainability Series
            </div>
          </div>
        </div>

        {/* Center (lg+): Core 4 Navigation Tabs */}
        <nav
          aria-label="Proposal sections"
          className="hidden lg:flex items-center gap-1 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-1 shrink-0"
        >
          {NAV_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 xl:px-3.5 py-2 text-[12px] xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${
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

        {/* Top-Right: Assumptions Trigger (Direct replacement for User Guide) */}
        <button
          type="button"
          onClick={() => onSelectTab("assumptions")}
          aria-current={isAssumptionsActive ? "page" : undefined}
          className={`inline-flex items-center gap-1.5 min-h-[44px] rounded-full border px-3 sm:px-4 py-2 text-[12px] sm:text-[12.5px] font-bold transition-colors shrink-0 whitespace-nowrap ${
            isAssumptionsActive
              ? "bg-[#121417] border-[#121417] text-white shadow-xs"
              : "bg-[#ECFDF5] border-[#10B981]/35 text-[#065F46] hover:bg-[#D1FAE5]"
          }`}
        >
          <CheckSquare
            className={`w-3.5 h-3.5 ${
              isAssumptionsActive ? "text-[#10B981]" : "text-[#047857]"
            }`}
            strokeWidth={2.2}
          />
          <span>Assumptions</span>
        </button>
      </div>
    </header>
  );
}
