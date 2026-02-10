"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/contexts/AuthProvider";
import { SignInSchema, AdminSignUpSchema } from "@/schemas/authSchema";
import Loader from "@/components/Loader";
import { VerifyEmailModal } from "@/components/auth/VerifyEmailModal";
import { AdminApplicationSentModal } from "@/components/auth/AdminApplicationSentModal";
import { cn } from "@/lib/utils";
import { ForgotPasswordModal } from "@/components/auth/ForgotPasswordModal";

const AuthClient = () => {
    const router = useRouter();
    const { user, loading, login, signUp } = useAuth();

    const [mode, setMode] = useState("signin");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showVerify, setShowVerify] = useState(false);
    const [showAdminApplication, setShowAdminApplication] = useState(false);
    const [showForgotPassword, setShowForgotPassword] = useState(false);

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
            <div className="min-h-screen flex items-center justify-center bg-[#0b0d12]">
                <Loader loadingText="Loading..." />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b0d12] flex items-center justify-center p-4 relative overflow-hidden text-white">
            {/* Ambient Background Glows */}
            <div className="pointer-events-none fixed -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/10 blur-[150px]" />
            <div className="pointer-events-none fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 max-w-md w-full bg-white/2 backdrop-blur-xl border border-white/5 rounded-3xl p-8 md:p-10 shadow-2xl"
            >
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-purple-300 via-indigo-300 to-purple-500">
                        {mode === "signin" ? "Admin Access" : "Request Access"}
                    </h1>
                    <p className="text-gray-400 text-sm mt-3">
                        {mode === "signin"
                            ? "Enter your credentials to continue"
                            : "Create an account to request admin privileges"}
                    </p>
                </div>

                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex flex-col gap-5"
                >
                    {mode === "signup" && (
                        <div className="space-y-1.5">
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-purple-400 transition-colors w-5 h-5" />
                                <input
                                    placeholder="Full Name"
                                    {...form.register("name")}
                                    className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-xl border border-white/5 focus:border-purple-500/30 focus:bg-white/10 focus:ring-4 focus:ring-purple-500/10 transition-all outline-none placeholder:text-zinc-600 font-medium"
                                />
                            </div>
                            {errors.name && (
                                <p className="text-red-400 text-xs pl-1">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-purple-400 transition-colors w-5 h-5" />
                            <input
                                type="email"
                                placeholder="Email Address"
                                {...form.register("email")}
                                className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-xl border border-white/5 focus:border-purple-500/30 focus:bg-white/10 focus:ring-4 focus:ring-purple-500/10 transition-all outline-none placeholder:text-zinc-600 font-medium"
                            />
                        </div>
                        {errors.email && (
                            <p className="text-red-400 text-xs pl-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-purple-400 transition-colors w-5 h-5" />
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                {...form.register("password")}
                                className="w-full pl-12 pr-12 py-3.5 bg-white/5 rounded-xl border border-white/5 focus:border-purple-500/30 focus:bg-white/10 focus:ring-4 focus:ring-purple-500/10 transition-all outline-none placeholder:text-zinc-600 font-medium"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        {/* Forgot Password Link - Only shown in Sign In mode */}
                        {mode === "signin" && (
                            <div className="flex justify-end px-1">
                                <button
                                    type="button"
                                    onClick={() => setShowForgotPassword(true)}
                                    className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 hover:text-purple-400 transition-colors"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        {errors.password && (
                            <p className="text-red-400 text-xs pl-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {mode === "signup" && (
                        <div className="space-y-1.5 mt-4">
                            {" "}
                            {/* Added margin to separate from confirmed password */}
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-purple-400 transition-colors w-5 h-5" />
                                <input
                                    type="password"
                                    placeholder="Confirm Password"
                                    {...form.register("confirmPassword")}
                                    className="w-full pl-12 pr-4 py-3.5 bg-white/5 rounded-xl border border-white/5 focus:border-purple-500/30 focus:bg-white/10 focus:ring-4 focus:ring-purple-500/10 transition-all outline-none placeholder:text-zinc-600 font-medium"
                                />
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-red-400 text-xs pl-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-6 overflow-hidden"
                    >
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                        {isSubmitting ? (
                            <Loader loadingText="Processing..." />
                        ) : (
                            <>
                                {mode === "signin" ? "Sign In" : "Create Account"}
                                {!isSubmitting && (
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                )}
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/5 text-center">
                    <p className="text-sm text-zinc-400">
                        {mode === "signin"
                            ? "Don't have an account?"
                            : "Already have an account?"}
                        <button
                            onClick={() => {
                                setMode(mode === "signin" ? "signup" : "signin");
                                form.reset();
                                setShowPassword(false);
                            }}
                            className="ml-2 font-semibold text-purple-300 hover:text-purple-200 hover:underline transition-colors"
                        >
                            {mode === "signin" ? "Request Access" : "Sign In"}
                        </button>
                    </p>
                </div>
            </motion.div>

            <VerifyEmailModal
                open={showVerify}
                onClose={() => setShowVerify(false)}
            />
            <ForgotPasswordModal
                open={showForgotPassword}
                onClose={() => setShowForgotPassword(false)}
            />
            <AdminApplicationSentModal
                open={showAdminApplication}
                onClose={() => setShowAdminApplication(false)}
            />
        </div>
    );
};
export default AuthClient;
