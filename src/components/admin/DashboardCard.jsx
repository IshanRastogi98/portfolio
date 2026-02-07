import React from "react";
import { cn } from "@/lib/utils";

export default function DashboardCard({ children, className }) {
    return (
        <div
            className={cn(
                "rounded-3xl bg-white/2 backdrop-blur-md border border-white/5 p-6 md:p-8 transition-all hover:bg-white/3",
                className
            )}
        >
            {children}
        </div>
    );
}
