"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();

  if (pathname === "/auth") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#F4F9F9] font-sans antialiased text-slate-900 overflow-x-hidden w-full">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
        <TopBar />

        <main className="  min-h-screen md:pl-(--sidebar-offset,17rem) pb-28 md:pb-0 p-3 sm:p-5 lg:p-8 transition-[padding] duration-300 ease-in-out overflow-y-auto overflow-x-hidden min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
