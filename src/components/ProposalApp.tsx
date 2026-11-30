"use client";

import { useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import { OverviewTab } from "@/components/OverviewTab";
import { WeeklyPlanTab } from "@/components/WeeklyPlanTab";
import { OperatingModelTab } from "@/components/OperatingModelTab";
import { CommercialsTab } from "@/components/CommercialsTab";
import { UserGuideModal } from "@/components/UserGuideModal";
import type { ProposalTabId, WeekNumber } from "@/types/proposal";

export function ProposalApp() {
  const [activeTab, setActiveTab] = useState<ProposalTabId>("overview");
  const [activeWeek, setActiveWeek] = useState<WeekNumber>(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const handleNavigate = (tab: ProposalTabId) => {
    setActiveTab(tab);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenWeeklyPlan = (week?: WeekNumber) => {
    if (week) {
      setActiveWeek(week);
    }
    handleNavigate("weekly");
  };

  return (
    <AppShell>
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main
        ref={mainRef}
        className="flex-1 min-h-0 overflow-y-auto lg:overflow-visible mobile-scroll w-full"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 pt-4 md:pt-7 pb-8 md:pb-12">
          {activeTab === "overview" && (
            <OverviewTab
              onOpenWeeklyPlan={handleOpenWeeklyPlan}
              onNavigateTab={handleNavigate}
            />
          )}

          {activeTab === "weekly" && (
            <WeeklyPlanTab
              activeWeek={activeWeek}
              onSelectWeek={setActiveWeek}
            />
          )}

          {activeTab === "workflow" && <OperatingModelTab />}

          {activeTab === "commercials" && <CommercialsTab />}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleNavigate} />

      {guideOpen && <UserGuideModal onClose={() => setGuideOpen(false)} />}
    </AppShell>
  );
}
