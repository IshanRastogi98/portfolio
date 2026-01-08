"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";

export default function DashboardLayout({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  /**
   * Compute auth state once per render
   * This prevents duplicated logic and accidental redirects
   */
  const authState = useMemo(() => {
    if (loading) return "loading";

    if (!user) return "unauthenticated";

    if (!user.emailVerified) return "unverified";

    if (user.role === "admin" || user.role === "master") {
      return "authorized";
    }

    return "unauthorized";
  }, [user, loading]);

  useEffect(() => {
    if (authState === "loading") return;

    switch (authState) {
      case "unauthenticated":
        router.replace("/auth");
        break;

      case "unverified":
        router.replace("/auth"); // or "/verify-email" if you have one
        break;

      case "unauthorized":
        router.replace("/"); //not admin
        break;

      case "authorized":
        // ✅ allowed, do nothing
        break;

      default:
        router.replace("/auth");
    }
  }, [authState, router]);

  /* ---------------- LOADING UI ---------------- */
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

  /* ---------------- BLOCK RENDER UNTIL AUTHORIZED ---------------- */
  if (authState !== "authorized") {
    // Prevent UI flash while redirecting
    return null;
  }

  return <>{children}</>;
}
