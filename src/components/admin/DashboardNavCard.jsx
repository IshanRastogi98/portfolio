import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DashboardCard from "./DashboardCard";

export default function DashboardNavCard({
    title,
    description,
    icon: Icon,
    href,
    stats,
    actionLabel = "Manage",
}) {
    return (
        <DashboardCard className="group relative flex flex-col justify-between overflow-hidden h-full">
            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                {/* Icon Header */}
                <div className="flex items-start justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-all duration-300">
                        {Icon && <Icon className="w-6 h-6 text-purple-300 group-hover:text-purple-100 transition-colors" />}
                    </div>
                    {stats && (
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs font-medium text-purple-200">
                            {stats}
                        </span>
                    )}
                </div>

                {/* Content */}
                <div className="space-y-2 mb-6">
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-100 transition-colors">
                        {title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>

            {/* Footer Action */}
            <div className="relative z-10 mt-auto pt-4 border-t border-white/5">
                <Link
                    href={href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-400 group-hover:text-purple-300 transition-colors group-hover:translate-x-1 duration-300"
                >
                    {actionLabel}
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </DashboardCard>
    );
}
