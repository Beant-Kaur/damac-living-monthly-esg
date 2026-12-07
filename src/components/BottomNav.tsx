"use client";

import {
  CalendarDays,
  CheckSquare,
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
  { id: "assumptions", label: "Assumptions", Icon: CheckSquare },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="no-print lg:hidden relative z-30 grid grid-cols-5 bg-white border-t border-[#E5E7EB] px-1 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shrink-0"
    >
      {MOBILE_TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? "page" : undefined}
            className="flex flex-col items-center justify-center gap-1 min-h-[54px] rounded-xl px-0.5 transition-colors active:scale-[0.97]"
          >
            <span
              className={`flex items-center justify-center w-10 h-6 rounded-full transition-colors duration-150 ${
                isActive ? "bg-[#ECFDF5]" : "bg-transparent"
              }`}
            >
              <Icon
                className={`w-[17px] h-[17px] transition-colors duration-150 ${
                  isActive ? "text-[#047857]" : "text-[#525C6B]"
                }`}
                strokeWidth={isActive ? 2.2 : 1.75}
              />
            </span>
            <span
              className={`text-[10px] leading-tight text-center transition-colors duration-150 ${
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
