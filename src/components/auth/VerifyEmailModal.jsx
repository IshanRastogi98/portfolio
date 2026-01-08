// components/auth/VerifyEmailModal.tsx
"use client";

import { toast } from "sonner";
import { AuthModal } from "../AuthModal";
import { useAuth } from "@/contexts/AuthProvider";
import { useState } from "react";
import Loader from "../Loader";
import { useRouter } from "next/navigation";

export function VerifyEmailModal({ open, onClose }) {
  const { user, loading, sendEmailVerification } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  async function resend() {
    if (!user) {
      toast.error("No user found. Login first.");
      onClose();
      return;
    }
    console.log("User state [verification modal]", user);
    if (user.emailVerified) {
      toast.error("Email already verified. Login");
      router.push("/admin/dashboard");
      return;
    }
    if (isLoading) return;
    setIsLoading(true);
    try {
      if (!user || !user.email) return;
      await sendEmailVerification();
      toast.success("Verification email sent again");
    } catch (error) {
      if (process.env.NODE_ENV === "development")
        console.error("Error sending verification email", error);
      if (error.code === "auth/too-many-requests")
        toast.error("Too many attempts. Try again later.");
      else if (error.code === "auth/invalid-email")
        toast.error("Invalid email");
      else toast.error("Failed to resend verification email");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthModal open={open} onClose={onClose} title="Verify your email">
      <p className="text-slate-200 text-sm mb-4 leading-relaxed">
        Your email address is not verified yet. Please verify it to continue.
      </p>
      <br />
      <p className="text-gray-400 text-xs mb-4 leading-relaxed tracking-wide">
        Note: After Verification, kindly login to submit the request for admin
        access.
      </p>

      <button
        onClick={resend}
        disabled={isLoading || loading}
        className="w-full py-2 rounded-lg bg-purple-500 hover:bg-purple-600 text-white font-semibold"
      >
        {isLoading ? (
          <Loader loadingText="Sending..." />
        ) : (
          "Resend Verification Email"
        )}
      </button>
    </AuthModal>
  );
}
