// components/auth/ForgotPasswordModal.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotPasswordSchema } from "@/schemas/authSchema";
import { z } from "zod";
import { sendPasswordResetEmail } from "firebase/auth";
import { toast } from "sonner";
import { AuthModal } from "../AuthModal";
import { auth } from "@/lib/firebase/firebase";
import { useAuth } from "@/contexts/AuthProvider";
import { useState } from "react";
import Loader from "../Loader";

export function ForgotPasswordModal({ open, onClose }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(ForgotPasswordSchema),
  });
  const { user, loading, resetPassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(data) {
    try {
      setIsLoading(true);
      await resetPassword(data.email);
      toast.success("Password reset email sent");
      onClose();
    } catch (error) {
      if (process.env.NODE_ENV === "development")
        console.error("Error sending reset password email", error);
      if (error.code === "auth/user-not-found") toast.error("User not found");
      else if (error.code === "auth/invalid-email")
        toast.error("Invalid email");
      else if (error.code === "auth/too-many-requests")
        toast.error("Too many attempts. Try again later.");
      else toast.error("Failed to send reset email");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthModal open={open} onClose={onClose} title="Reset Password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm text-slate-300">Email</label>
          <input
            {...register("email")}
            className="w-full mt-1 px-3 py-2 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        <button
          disabled={isSubmitting || isLoading || loading}
          type="submit"
          className="w-full py-2 rounded-lg bg-purple-500 hover:bg-purple-600 text-white font-semibold"
        >
          {isSubmitting || isLoading ? (
            <Loader loadingText="Sending..." />
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>
    </AuthModal>
  );
}
