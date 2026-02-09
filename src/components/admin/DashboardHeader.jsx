import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LogoutBtn from "../auth/LogoutBtn";

export default function DashboardHeader({ title, description, children, actionLabel, actionHref, logoutAllowed = false }) {
    return (
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div className="space-y-2">
                {actionHref && (
                    <Link
                        href={actionHref}
                        className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-2 group"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        {actionLabel}
                    </Link>
                )}
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-purple-300 via-indigo-300 to-purple-500">
                    {title}
                </h1>
                {description && (
                    <p className="text-gray-400 max-w-xl text-sm md:text-base">
                        {description}
                    </p>
                )}
                <div className="h-px w-full max-w-[200px] bg-linear-to-r from-purple-500/30 to-transparent mt-4" />
            </div>
            <div className="flex items-center gap-2">{children}
                {logoutAllowed && (
                    <LogoutBtn />
                )}
            </div>

        </header>
    );
}