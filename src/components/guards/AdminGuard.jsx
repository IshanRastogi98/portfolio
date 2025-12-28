"use client";

import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function AdminGuard({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (
      !loading &&
      (!user || user.email !== process.env.NEXT_PUBLIC_ADMIN_EMAILS)
    ) {
      router.replace("/");
    }
  }, [user, loading, router]);

  if (loading) return null;
  if (!user || user.email !== process.env.NEXT_PUBLIC_ADMIN_EMAILS) return null;

  return <>{children}</>;
}
