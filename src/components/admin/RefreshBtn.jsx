'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RefreshBtn() {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [isAnimating, setIsAnimating] = useState(false);

    const handleRefresh = () => {
        setIsAnimating(true);
        // startTransition tracks the server-side re-fetching status
        startTransition(() => {
            router.refresh();
            // Artificial delay 
            setTimeout(() => setIsAnimating(false), 200);
        });
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleRefresh}
            disabled={isPending}
            className="
        relative overflow-hidden inline-flex items-center gap-2.5 px-5 py-2.5
        rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md
        text-sm font-semibold text-zinc-400 transition-all
        hover:bg-purple-500/10 hover:border-purple-500/30 hover:text-purple-200
        disabled:opacity-50 disabled:cursor-not-allowed group
      "
        >
            <RefreshCw
                className={cn(
                    "h-4 w-4 transition-all duration-500",
                    (isPending || isAnimating) ? "animate-spin text-purple-400" : "group-hover:text-purple-400 group-hover:rotate-45"
                )}
            />
            <span className="relative z-10 tracking-tight">
                {isPending ? "Syncing..." : "Refresh Data"}
            </span>
        </motion.button>
    );
}