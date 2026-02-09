"use client";

import DashboardCard from "@/components/admin/DashboardCard";
import { Pencil, Trash2, Calendar, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePointerType } from "@/hooks/usePointerType";

export default function TimelineCard({ item, onEdit, onDelete }) {
    const isCurrent = item.is_current;
    const { isTouch } = usePointerType();

    // Format date helper
    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        // Assuming YYYY-MM format or similar string. 
        // If it's a specific format we should parse it, but based on schema it's a string.
        return dateStr;
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={!isTouch && { y: -4 }}
            whileTap={!isTouch && { y: 0 }}
            transition={{ duration: 0.2 }}
        >
            <DashboardCard className="h-full flex flex-col p-6 overflow-hidden group border-white/5 bg-black/20 hover:bg-white/3 relative">

                {/* Type Badge */}
                <div className="absolute top-4 right-4">
                    <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border",
                        item.timeline?.type === 'job' ? "bg-purple-500/10 border-purple-500/20 text-purple-400" :
                            item.timeline?.type === 'internship' ? "bg-blue-500/10 border-blue-500/20 text-blue-400" :
                                item.timeline?.type === 'freelance' ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" :
                                    item.timeline?.type === 'research' ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
                                        item.timeline?.type === 'member' ? "bg-pink-500/10 border-pink-500/20 text-pink-400" :
                                            "bg-zinc-500/10 border-zinc-500/20 text-zinc-400"
                    )}>
                        {item.timeline?.type}
                    </span>
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-500">
                        #{item.timeline?.order}
                    </span>
                </div>

                {/* Header */}
                <div className="mb-4 pr-16">
                    <h3 className="font-bold text-lg text-white leading-tight">
                        {item.role}
                    </h3>
                    <p className="text-sm text-purple-300 font-medium mt-1">
                        {item.company}
                    </p>
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap gap-3 text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>
                            {formatDate(item.start_date)} — {isCurrent ? <span className="text-green-400 font-bold">Present</span> : formatDate(item.end_date)}
                        </span>
                    </div>
                    {item.location && (
                        <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md">
                            <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                            <span>{item.location}</span>
                        </div>
                    )}
                </div>

                {/* Description */}
                <div className="flex-1 mb-4">
                    <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                        {item.description}
                    </p>

                    {/* Highlights Preview */}
                    {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-3 space-y-1">
                            {item.highlights.slice(0, 2).map((highlight, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-xs text-zinc-500">
                                    <span className="mt-1 w-1 h-1 rounded-full bg-purple-500/50 shrink-0" />
                                    <span className="line-clamp-1">{highlight}</span>
                                </div>
                            ))}
                            {item.highlights.length > 2 && (
                                <span className="text-[10px] text-zinc-600 pl-3">
                                    +{item.highlights.length - 2} more highlights
                                </span>
                            )}
                        </div>
                    )}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                    {item.tech_stack?.slice(0, 5).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] text-zinc-300">
                            {tech}
                        </span>
                    ))}
                    {item.tech_stack?.length > 5 && (
                        <span className="px-2 py-0.5 text-[10px] text-zinc-500">
                            +{item.tech_stack.length - 5}
                        </span>
                    )}
                </div>
                {/* Actions: Always visible on mobile, hover on desktop */}
                <div className="absolute top-10 right-4 flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all bg-black/80 backdrop-blur-sm rounded-full p-1.5 border border-white/10 shadow-xl z-30 translate-x-0 lg:translate-x-2 lg:group-hover:translate-x-0">
                    <button
                        onClick={() => onEdit(item)}
                        className="p-2 rounded-full bg-white/10 hover:bg-purple-500/20 text-zinc-400 hover:text-purple-400 transition-colors active:scale-95 touch-manipulation"
                        title="Edit"
                        aria-label="Edit Timeline Entry"
                    >
                        <Pencil className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => onDelete()}
                        className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 text-zinc-400 hover:text-red-400 transition-colors active:scale-95 touch-manipulation"
                        title="Delete"
                        aria-label="Delete Timeline Entry"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>

            </DashboardCard>
        </motion.div>
    );
}
