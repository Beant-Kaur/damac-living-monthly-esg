"use client";

import { useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import { OverviewTab } from "@/components/OverviewTab";
import { EditorialPlanTab } from "@/components/EditorialPlanTab";
import { OperatingModelTab } from "@/components/OperatingModelTab";
import { CommercialsTab } from "@/components/CommercialsTab";
import { AssumptionsTab } from "@/components/AssumptionsTab";
import { ExecutiveSummaryModal } from "@/components/ExecutiveSummaryModal";
import type { EditorialMonthNumber, ProposalTabId } from "@/types/proposal";

export function ProposalApp() {
  const [activeTab, setActiveTab] = useState<ProposalTabId>("overview");
  const [activeMonth, setActiveMonth] = useState<EditorialMonthNumber>(1);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const handleNavigate = (tab: ProposalTabId) => {
    setActiveTab(tab);
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenEditorialMonth = (month?: EditorialMonthNumber) => {
    if (month) {
      setActiveMonth(month);
    }
    handleNavigate("plan");
  };

  return (
    <AppShell>
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        onOpenExecutivePdf={() => setPdfModalOpen(true)}
      />

      <main
        ref={mainRef}
        className="no-print flex-1 min-h-0 overflow-y-auto lg:overflow-visible mobile-scroll w-full"
      >
        <div className="max-w-[1260px] mx-auto px-4 md:px-6 lg:px-8 pt-4 md:pt-7 pb-8 md:pb-12">
          {activeTab === "overview" && (
            <OverviewTab
              onOpenEditorialMonth={handleOpenEditorialMonth}
              onNavigateTab={handleNavigate}
            />
          )}

          {activeTab === "plan" && (
            <EditorialPlanTab
              activeMonth={activeMonth}
              onSelectMonth={setActiveMonth}
            />
          )}

          {activeTab === "workflow" && <OperatingModelTab />}

          {activeTab === "commercials" && (
            <CommercialsTab
              onOpenExecutivePdf={() => setPdfModalOpen(true)}
            />
          )}

          {activeTab === "assumptions" && (
            <AssumptionsTab
              onOpenExecutivePdf={() => setPdfModalOpen(true)}
            />
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={handleNavigate} />

      {pdfModalOpen && (
        <ExecutiveSummaryModal onClose={() => setPdfModalOpen(false)} />
      )}
    </AppShell>
  );
}
