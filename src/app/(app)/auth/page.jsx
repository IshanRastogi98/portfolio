"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { FiMail, FiLock, FiUser } from "react-icons/fi";
import { useRouter } from "next/navigation";

import { useAuth } from "@/contexts/AuthProvider";
import { SignInSchema, AdminSignUpSchema } from "@/schemas/authSchema";
import Loader from "@/components/Loader";
import { VerifyEmailModal } from "@/components/auth/VerifyEmailModal";
import { AdminApplicationSentModal } from "@/components/auth/AdminApplicationSentModal";
import { cn } from "@/lib/utils";
import { genericBtn } from "@/configs/uiTokens";

const AuthPage = () => {
  const router = useRouter();
  const { user, loading, login, signUp } = useAuth();

  const [mode, setMode] = useState("signin");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [showAdminApplication, setShowAdminApplication] = useState(false);

  const schema = mode === "signin" ? SignInSchema : AdminSignUpSchema;

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues:
      mode === "signin"
        ? { email: "", password: "" }
        : { name: "", email: "", password: "", confirmPassword: "" },
  });

  const { errors } = form.formState;

  /* ---------------- AUTH STATE REACTION ---------------- */
  useEffect(() => {
    if (loading || !user) return;

    if (!user.emailVerified) {
      setShowVerify(true);
      toast.warning("Email verification required");
      return;
    }

    if (!user.role || (user.role !== "admin" && user.role !== "master")) {
      setShowAdminApplication(true);
      return;
    }

    toast.success("Authenticated successfully");
    router.replace("/");
  }, [user, loading, router]);

  /* ---------------- SUBMIT ---------------- */
  async function onSubmit(data) {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      let authResult;

      if (mode === "signin") {
        authResult = await login(data.email, data.password);
      } else {
        authResult = await signUp(data.email, data.password, {
          displayName: data.name,
        });

        toast.success("Account created", {
          description: "Verification email sent to your inbox.",
        });

        // After signup, switch to signin UX
        setMode("signin");
      }

      /**
       * Normalize user source:
       * - Some providers return the user
       * - Otherwise fall back to context-updated user
       */
      const currentUser = authResult?.user ?? user;

      if (!currentUser) return;

      /* ---------------- LIVE CHECKS ---------------- */

      // 1️⃣ Email not verified → show verify modal
      if (!currentUser.emailVerified) {
        setShowVerify(true);
        toast.warning("Email verification required", {
          description: "Please verify your email to continue.",
        });
        return;
      }

      // 2️⃣ Verified but not admin/master → show application modal
      if (
        !currentUser.role ||
        (currentUser.role !== "admin" && currentUser.role !== "master")
      ) {
        setShowAdminApplication(true);
        return;
      }

      // 3️⃣ Fully authorized → proceed
      toast.success("Welcome Back", {
        description: "Authenticated successfully...",
      });
      router.replace("/");
    } catch (err) {
      if (process.env.NODE_ENV === "development") {
        console.error("[Auth]", err);
      }

      const code = err?.code;
      switch (code) {
        case "auth/user-not-found":
          toast.error("Account not found");
          break;
        case "auth/wrong-password":
          toast.error("Incorrect password");
          break;
        case "auth/email-already-in-use":
          toast.error("Email already in use");
          break;
        case "auth/too-many-requests":
          toast.error("Too many attempts. Try again later.");
          break;
        default:
          toast.error("Authentication failed");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Loader loadingText="Loading..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden text-white">
      {/* Glow */}
      <div className="absolute w-72 h-72 bg-purple-700/40 blur-3xl rounded-full -top-10 -left-10" />
      <div className="absolute w-72 h-72 bg-blue-700/40 blur-3xl rounded-full bottom-10 right-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-8 py-10 shadow-2xl"
      >
        <h1 className="text-3xl font-extrabold text-purple-200 text-center">
          {mode === "signin" ? "Admin Sign In" : "Admin Sign Up"}
        </h1>

        <p className="text-center text-gray-300 text-sm mt-2 mb-8">
          Authorized Personnel Only
        </p>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          {mode === "signup" && (
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                placeholder="Full Name"
                {...form.register("name")}
                className="w-full pl-12 pr-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:ring-2 focus:ring-purple-400"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>
          )}

          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              {...form.register("email")}
              className="w-full pl-12 pr-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...form.register("password")}
              className="w-full pl-12 pr-12 py-3 bg-white/10 rounded-xl border border-white/20 focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {mode === "signup" && (
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="Confirm Password"
                {...form.register("confirmPassword")}
                className="w-full pl-12 pr-4 py-3 bg-white/10 rounded-xl border border-white/20 focus:ring-2 focus:ring-purple-400"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              genericBtn,
              "bg-purple-600! hover:bg-purple-700! disabled:opacity-60!"
            )}
          >
            {isSubmitting ? (
              <Loader loadingText="Processing..." />
            ) : mode === "signin" ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          {mode === "signin" ? (
            <>
              New admin?{" "}
              <button
                onClick={() => setMode("signup")}
                className="text-purple-300 hover:underline"
              >
                Create account
              </button>
            </>
          ) : (
            <>
              Already have access?{" "}
              <button
                onClick={() => setMode("signin")}
                className="text-purple-300 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </motion.div>

      <VerifyEmailModal
        open={showVerify}
        onClose={() => setShowVerify(false)}
      />
      <AdminApplicationSentModal
        open={showAdminApplication}
        onClose={() => setShowAdminApplication(false)}
      />
    </div>
  );
};
export default AuthPage;
