"use client";

import Image from "next/image";
import {
  BookOpen,
  CalendarDays,
  Compass,
  FileSpreadsheet,
  GitBranch,
} from "lucide-react";
import type { ProposalTabId } from "@/types/proposal";

interface TopNavProps {
  activeTab: ProposalTabId;
  onSelectTab: (tab: ProposalTabId) => void;
  onOpenGuide: () => void;
}

const NAV_TABS: {
  id: ProposalTabId;
  label: string;
  Icon: typeof Compass;
}[] = [
  { id: "overview", label: "Overview", Icon: Compass },
  { id: "weekly", label: "Weekly Plan", Icon: CalendarDays },
  { id: "workflow", label: "How It Works", Icon: GitBranch },
  { id: "commercials", label: "Commercials", Icon: FileSpreadsheet },
];

export function TopNav({
  activeTab,
  onSelectTab,
  onOpenGuide,
}: TopNavProps) {
  return (
    <header className="relative lg:sticky lg:top-0 z-30 w-full bg-white border-b border-[#E5E7EB] pt-[env(safe-area-inset-top)] shrink-0">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden lg:flex items-center pr-3 border-r border-[#E5E7EB]">
            <Image
              src="/damac-changemakers-logo.png"
              alt="DAMAC ChangeMakers"
              width={1024}
              height={341}
              priority
              className="h-8 w-auto object-contain select-none"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-[#525C6B] leading-tight truncate">
              DAMAC Living App
            </div>
            <div className="text-[15px] md:text-[16px] font-bold tracking-[-0.02em] text-[#121417] leading-tight truncate">
              Monthly ESG Series
            </div>
          </div>
        </div>

        {/* Desktop & Laptop Horizontal Tabs */}
        <nav
          aria-label="Proposal sections"
          className="hidden lg:flex items-center gap-1 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] p-1"
        >
          {NAV_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-1.5 lg:gap-2 rounded-lg px-2.5 lg:px-3.5 py-2 text-[12.5px] lg:text-[13px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#121417] text-white shadow-xs"
                    : "text-[#475569] hover:text-[#121417] hover:bg-white"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-[#10B981]" : "text-[#475569]"
                  }`}
                  strokeWidth={2}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Friendly Non-Technical User Guide Trigger */}
        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-[#ECFDF5] border border-[#10B981]/35 px-4 py-2 text-[12.5px] font-bold text-[#065F46] hover:bg-[#D1FAE5] transition-colors shrink-0 whitespace-nowrap"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#047857]" strokeWidth={2.2} />
          <span>User Guide</span>
        </button>
      </div>
    </header>
  );
}
