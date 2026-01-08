"use client";

import { toast } from "sonner";
import { AuthModal } from "../AuthModal";
import { useAuth } from "@/contexts/AuthProvider";
import { useEffect, useState } from "react";
import Loader from "../Loader";
import { useRouter } from "next/navigation";
import { sendApplicationToMaster } from "@/app/actions";

export function AdminApplicationSentModal({ open, onClose }) {
  const { user, loading, logout, refreshUser, getToken } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const router = useRouter();

  /* ---------------- SEND / RESEND APPLICATION ---------------- */
  async function handleSendOrResendApplication() {
    if (!user) {
      toast.error("Session expired. Please login again.");
      await handleBackToLogin();
      return;
    }

    if (!user.emailVerified) {
      toast.error("Please verify your email before applying for admin access.");
      return;
    }

    setIsSending(true);

    try {
      const idToken = await getToken();
      const res = await sendApplicationToMaster({ idToken });

      if (!res || res.type === "error") {
        toast.error(res?.message ?? "Failed to submit application");
        return;
      }

      switch (res.type) {
        case "created":
          toast.success("Application submitted", {
            description:
              "Your admin request has been sent to the master for review.",
          });
          break;

        case "reapplied":
          toast.success("Application resubmitted", {
            description:
              "Your previous application expired. A new request has been sent.",
          });
          break;

        case "already-pending":
          toast.info("Application already under review", {
            description: "Your admin application is still pending approval.",
          });
          break;

        case "already-approved":
          toast.success("Admin access already granted", {
            description:
              "You already have admin privileges. Refresh your status to continue.",
          });
          break;

        default:
          toast.error("Unexpected response from server");
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("[AdminApplication] send error:", error);
      }
      toast.error("Something went wrong while submitting your application");
    } finally {
      setIsSending(false);
    }
  }
  useEffect(() => {
    if (!open) return;

    handleSendOrResendApplication();
  }, []);
  /* ---------------- BACK TO LOGIN ---------------- */
  async function handleBackToLogin() {
    try {
      await logout();
      onClose();
      router.push("/admin/sign-in");
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("[AdminApplication] logout error:", error);
      }
      toast.error("Failed to logout. Please try again.");
    }
  }

  /* ---------------- REFRESH STATUS ---------------- */
  async function handleRefreshStatus() {
    if (!user) {
      toast.error("Session expired. Please login again.");
      await handleBackToLogin();
      return;
    }

    setIsRefreshing(true);
    try {
      await refreshUser(); // force token refresh

      toast.success("Status refreshed", {
        description:
          "If approved by the master, admin access will be enabled automatically.",
      });

      if (user.role === "admin" || user.role === "master") {
        router.push("/admin/dashboard");
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("[AdminApplication] refresh error:", error);
      }
      toast.error("Failed to refresh status. Try again later.");
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <AuthModal
      open={open}
      onClose={onClose}
      title="Admin Application Submitted"
    >
      {/* Description */}
      <p className="text-slate-200 text-sm leading-relaxed mb-6">
        Your request for{" "}
        <span className="font-semibold text-purple-300">Admin access</span> has
        been submitted to the Master.
        <br />
        <br />
        Once approved, you will automatically gain access to the admin
        dashboard. You may refresh your status or resend the application if it
        expires.
      </p>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        {/* Refresh Status */}
        <button
          onClick={handleRefreshStatus}
          disabled={isRefreshing || isSending || loading}
          className="
            w-full py-2 rounded-lg
            bg-purple-500 hover:bg-purple-600
            text-white font-semibold
            transition disabled:opacity-60
          "
        >
          {isRefreshing ? (
            <Loader loadingText="Refreshing status..." />
          ) : (
            "Refresh Status"
          )}
        </button>

        {/* Resend Application */}
        <button
          onClick={handleSendOrResendApplication}
          disabled={isSending || isRefreshing || loading}
          className="
            w-full py-2 rounded-lg
            bg-indigo-500/80 hover:bg-indigo-500
            text-white font-medium
            transition disabled:opacity-60
          "
        >
          {isSending ? (
            <Loader loadingText="Submitting request..." />
          ) : (
            "Resend Application for Admin"
          )}
        </button>

        {/* Back to Login */}
        <button
          onClick={handleBackToLogin}
          disabled={isRefreshing || isSending || loading}
          className="
            w-full py-2 rounded-lg
            bg-white/10 hover:bg-white/20
            border border-white/20
            text-slate-200 font-medium
            transition
          "
        >
          Back to Login
        </button>
      </div>
    </AuthModal>
  );
}
