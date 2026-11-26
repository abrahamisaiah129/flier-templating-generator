"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  PlusCircle,
  Briefcase,
  FileCode2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/new", label: "New Property", icon: PlusCircle },
  { href: "/converter", label: "SVG to Code", icon: FileCode2 },
  { href: "/history", label: "History", icon: Briefcase },
];

const EXPANDED_OFFSET = "17rem";
const COLLAPSED_OFFSET = "7rem";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-offset",
      collapsed ? COLLAPSED_OFFSET : EXPANDED_OFFSET
    );
  }, [collapsed]);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Desktop floating sidebar */}
      <aside
        className={`hidden md:flex flex-col 
          
           top-4 bottom-4 left-4 bg-[#1B494E] z-30 
           shadow-2xl shadow-black/20 border border-teal-800/40 h-screen
           transition-[width] duration-300 ease-in-out ${
          collapsed ? "w-20" : "w-60"
        }`}
      >
        <div
          className={`flex items-center pt-8 pb-10 ${
            collapsed ? "justify-center px-0" : "justify-between px-6"
          }`}
        >
          <div className={`flex items-center ${collapsed ? "" : "gap-3"}`}>
            <Image
              src="/propkit-logo.png"
              alt="PropKit"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
            <span
              className={`text-2xl font-semibold tracking-tight text-white ${
                collapsed ? "hidden" : ""
              }`}
            >
              PropKit
            </span>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center rounded-xl text-sm font-semibold transition-colors ${
                  collapsed ? "justify-center px-0 py-3.5" : "gap-3.5 px-4 py-3.5"
                } ${
                  active
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/30"
                    : "text-slate-200/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                <span className={collapsed ? "hidden" : "truncate"}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div
          className={`border-t border-white/10 text-xs text-white/50 ${
            collapsed ? "hidden" : "p-5"
          }`}
        >
          <div className="font-semibold text-white/80">Built for Realtors</div>
          <div className="text-[11px] mt-0.5">Automate your real estate marketing</div>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((current) => !current)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="m-3 flex items-center justify-center h-10 rounded-xl text-slate-200/90 hover:bg-white/10 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </aside>

      {/* Mobile floating bottom bar */}
      <nav className="md:hidden fixed inset-x-4 z-30 bottom-[max(1rem,env(safe-area-inset-bottom))] bg-[#1B494E] rounded-2xl shadow-2xl shadow-black/25 border border-teal-800/40">
        <ul className="grid grid-cols-4 px-2 py-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 py-2 rounded-xl text-[11px] font-semibold transition-colors ${
                    active ? "text-orange-400" : "text-slate-300/70 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${
                      active ? "bg-orange-500 text-white shadow-md shadow-orange-500/30" : ""
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="truncate max-w-full px-1">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}