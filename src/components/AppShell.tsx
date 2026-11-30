"use client";

import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="h-[100dvh] lg:h-auto lg:min-h-[100dvh] w-full flex flex-col bg-[#F8F9FA]">
      {children}
    </div>
  );
}
