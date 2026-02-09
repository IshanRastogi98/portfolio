
'use client';
import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, Loader2 } from "lucide-react"; // LogOut icon is more intuitive
import { motion } from "framer-motion";

export default function LogoutBtn() {
    const { logout } = useAuth();
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogout = async () => {
        if (loading) return;
        setLoading(true);
        try {
            await logout();
            router.push("/");
        } catch (error) {
            setLoading(false);
            console.error("Logout failed", error);
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            disabled={loading}
            className="
                relative overflow-hidden inline-flex items-center gap-2.5 px-5 py-2.5
                rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-md
                text-sm font-semibold text-zinc-300 transition-all
                hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400
                disabled:opacity-50 disabled:cursor-not-allowed group
            "
        >
            {/* Subtle Inner Glow on Hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/0 via-red-500/5 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />

            {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
                <LogOut className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            )}

            <span className="relative z-10">
                {loading ? "Terminating..." : "Logout"}
            </span>
        </motion.button>
    );
}

