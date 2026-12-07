"use client";

import {
  CalendarDays,
  Compass,
  FileSpreadsheet,
  GitBranch,
} from "lucide-react";
import type { ProposalTabId } from "@/types/proposal";

interface BottomNavProps {
  activeTab: ProposalTabId;
  onSelectTab: (tab: ProposalTabId) => void;
}

const MOBILE_TABS: {
  id: ProposalTabId;
  label: string;
  Icon: typeof Compass;
}[] = [
  { id: "overview", label: "Overview", Icon: Compass },
  { id: "plan", label: "Editorial Plan", Icon: CalendarDays },
  { id: "workflow", label: "How It Works", Icon: GitBranch },
  { id: "commercials", label: "Commercials", Icon: FileSpreadsheet },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden relative z-30 grid grid-cols-4 bg-white border-t border-[#E5E7EB] px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shrink-0"
    >
      {MOBILE_TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? "page" : undefined}
            className="flex flex-col items-center justify-center gap-1 min-h-[52px] rounded-xl transition-colors active:scale-[0.97]"
          >
            <span
              className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors duration-150 ${
                isActive ? "bg-[#ECFDF5]" : "bg-transparent"
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] transition-colors duration-150 ${
                  isActive ? "text-[#047857]" : "text-[#525C6B]"
                }`}
                strokeWidth={isActive ? 2.2 : 1.75}
              />
            </span>
            <span
              className={`text-[11px] leading-none transition-colors duration-150 ${
                isActive
                  ? "font-semibold text-[#121417]"
                  : "font-medium text-[#525C6B]"
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
