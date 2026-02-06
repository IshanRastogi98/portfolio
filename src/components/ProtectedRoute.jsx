"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";

/**
 * ProtectedRoute
 *
 * Props:
 * - children: ReactNode
 * - allowedRoles?: array of allowed roles (e.g. ["admin", "master"])
 * - redirectTo?: fallback redirect path
 */
export default function ProtectedRoute({
    children,
    allowedRoles = [],
    redirectTo = "/auth",
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    /**
     * Resolve auth state deterministically
     * Prevents scattered conditional logic
     */
    const authState = useMemo(() => {
        if (loading) return "loading";

        if (!user) return "unauthenticated";

        if (!user.emailVerified) return "unverified";

        if (
            allowedRoles.length > 0 &&
            !allowedRoles.includes(user.role)
        ) {
            return "unauthorized";
        }

        return "authorized";
    }, [user, loading, allowedRoles]);

    /**
     * Handle redirects AFTER auth state is known
     */
    useEffect(() => {
        if (authState === "loading") return;

        switch (authState) {
            case "unauthenticated":
                router.replace(redirectTo);
                break;

            case "unverified":
                router.replace("/auth"); // or "/verify-email"
                break;

            case "unauthorized":
                router.replace("/");
                break;

            case "authorized":
                // ✅ allowed
                break;

            default:
                router.replace(redirectTo);
        }
    }, [authState, router, redirectTo]);

    /* ---------------- LOADING STATE ---------------- */
    if (authState === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4" />
                    <p className="text-gray-600">Checking authentication…</p>
                </div>
            </div>
        );
    }

    /* ---------------- BLOCK UI DURING REDIRECT ---------------- */
    if (authState !== "authorized") {
        return null;
    }

    return <>{children}</>;
}
