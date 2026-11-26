"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export function TopBar() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const pageTitle =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/profile"
        ? "Profile":pathname === "/new"
        ? "New Property"
        : pathname === "/settings"
          ? "Settings"
          : pathname
              .split("/")
              .filter(Boolean)
              .join(" - ")
              .replace(/^./, (character) => character.toUpperCase());
  // const displayName =user?.displayName || user?.email?.split("@")[0] || "Guest";

  return (
    <header className="h-16 px-3 sm:px-6 lg:px-8 bg-[#F4F9F9] flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-2.5">
        <h1 className="text-lg sm:text-xl font-black tracking-tight text-[#1B494E]">
        {pageTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href={user ? "/profile" : "/auth"}
          className="flex items-center rounded-lg px-3 py-1.5 text-sm font-semibold text-white transition-colors"
        >
          <div className="mr-2 h-6 w-6 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user?.photoURL || "/user-icon.webp"}
              alt="User"
              width={24}
              height={24}
              className="h-full w-full object-cover"
            />
          </div>
          {loading ? "Loading..." : user ? " " : "Sign In"}
        </Link>
      </div>
    </header>
  );
}
