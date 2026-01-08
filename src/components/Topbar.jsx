"use client";

import { LogOut, Menu } from "lucide-react";
import { useAuth } from "@/contexts/AuthProvider";
import { useSidebar } from "@/contexts/SidebarContext";
import { cardRadius, genericBtn, glass } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


export default function Topbar() {
  const { logout } = useAuth();
  const { toggleSidebar } = useSidebar();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      router.replace("/");
    } catch (err) {
      toast.error("Failed to log out");
    }
  };

  return (
    <header
      className={`
        h-16
        ${glass}
        ${cardRadius}
        mx-4 mt-4
        flex items-center
      `}
    >
      <div className="flex w-full items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className={cn(genericBtn, "lg:hidden")}
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Admin Dashboard
          </span>
        </div>

        <button
          onClick={handleLogout}
          className={cn(
            genericBtn,
            "hover:text-red-500 dark:hover:text-red-600"
          )}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
