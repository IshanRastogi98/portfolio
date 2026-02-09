"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Code2, Layers, LayoutDashboard, X } from "lucide-react";
import { cardRadius, glassStrong } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { genericBtn } from "@/configs/uiTokens";
import { useSidebar } from "@/contexts/SidebarContext";
import { useEffect } from "react";

const nav = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/admin/dashboard/profile", icon: User },
  { name: "Skills", href: "/admin/dashboard/skills", icon: Code2 },
  { name: "Projects", href: "/admin/dashboard/projects", icon: Layers },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isSidebarOpen, setSidebarOpen } = useSidebar();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname, setSidebarOpen]);

  return (
    <>
      <aside
        className={cn(
          `fixed lg:relative lg:translate-x-0`,
          `w-64 shrink-0`,
          glassStrong,
          cardRadius,
          `m-0 lg:m-4`,
          `flex flex-col z-20`,
          `h-screen lg:h-auto`,
          `transition-transform duration-300 ease-in-out`,
          {
            "-translate-x-full": !isSidebarOpen,
            "translate-x-0": isSidebarOpen,
          }
        )}
        aria-label="Admin navigation"
      >
        {/* Branding */}
        <div className="px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              Admin Panel
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Portfolio control
            </p>
          </div>
          <button
            className={cn(genericBtn, "lg:hidden h-10 w-10 p-0 rounded-full flex items-center justify-center")}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-2" role="navigation">
          {nav.map(({ name, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={name}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(genericBtn, "flex items-start gap-4 py-3 px-4 min-h-[48px] text-base")} // Increased target and text size
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {name}
              </Link>
            );
          })}
        </nav>
      </aside>
      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </>
  );
}
