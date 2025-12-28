"use client";

import { AdminGuard } from "@/components/guards/AdminGuard";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { SidebarProvider } from "@/contexts/SidebarContext";

export default function AdminLayout({ children }) {
  return (
    <AdminGuard>
      <SidebarProvider>
        <div
          className="
            min-h-screen
            bg-gradient-to-br
            from-zinc-100 via-white to-zinc-100
            dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950
            text-zinc-900 dark:text-zinc-100
          "
        >
          <div className="absolute w-72 h-72 bg-purple-700/25 blur-3xl rounded-full -top-10 -left-10"></div>
          <div className="absolute w-72 h-72 bg-blue-700/25 blur-3xl rounded-full bottom-10 right-10"></div>

          <div className="flex h-screen overflow-hidden backdrop-blur-lg">
            {/* Sidebar */}
            <Sidebar />

            {/* Main area */}
            <div className="flex flex-col flex-1 overflow-x-hidden">
              <Topbar />

              {/* Page content */}
              <main
                id="main-content"
                className="
                  flex-1
                  overflow-y-auto
                  px-4 md:px-8 py-10
                  focus:outline-none
                "
              >
                {children}
              </main>
            </div>
          </div>
        </div>
      </SidebarProvider>
    </AdminGuard>
  );
}
