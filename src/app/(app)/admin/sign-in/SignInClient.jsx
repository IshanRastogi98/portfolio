"use client";
import { useForm } from "react-hook-form";
import { signInValidationSchema } from "@/schemas/signInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthContext } from "@/contexts/AuthProvider";
import { motion } from "framer-motion";
import { useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";
import { FiMail, FiLock } from "react-icons/fi";
import { genericBtn } from "@/configs/uiTokens";
import { cn } from "@/lib/utils";
import Loading from "./loading";

const SignInClient = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user, loading, login, isAdmin } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (user) {
      router.replace(isAdmin ? "/admin/dashboard" : "/");
    }
  }, [user, loading, router, isAdmin]);

  const form = useForm({
    resolver: zodResolver(signInValidationSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const errors = form.formState.errors;

  const onSubmit = async (data) => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      await login(data.email, data.password);
    } catch (error) {
      setError(error.message ?? "Something went wrong. Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  if (loading)
    return (
      <>
        <Loading />
      </>
    );

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden text-white">
      <div className="absolute w-72 h-72 bg-purple-700/40 blur-3xl rounded-full -top-10 -left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-700/40 blur-3xl rounded-full bottom-10 right-10"></div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          relative z-10 max-w-md w-full
          bg-white/10 backdrop-blur-xl
          border border-white/20 shadow-2xl
          rounded-3xl px-8 py-10
        "
      >
        <h1 className="text-3xl font-extrabold text-purple-200 tracking-wide text-center">
          Admin Sign In
        </h1>
        <p className="text-center text-gray-300 text-sm mt-2 mb-8">
          Restricted Access • Authorized Personnel Only
        </p>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <div className="relative">
            <label htmlFor="email" className="sr-only">
              Admin Email
            </label>
            <FiMail className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
            <input
              id="email"
              type="text"
              {...form.register("email")}
              placeholder="Admin Email"
              className="w-full pl-12 pr-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs italic">
              {errors.email.message}
            </p>
          )}
          <div className="relative">
            <label htmlFor="password" className="sr-only">
              Admin Password
            </label>
            <FiLock className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
            <input
              id="password"
              type="password"
              {...form.register("password")}
              placeholder="Admin Password"
              className="w-full pl-12 pr-4 py-3 bg-white/10 text-white rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs italic">
              {errors.password.message}
            </p>
          )}
          {error && error.length > 0 && (
            <p className="text-red-500 text-xs italic">{error}</p>
          )}
          <button
            type="submit"
            className={cn(
              genericBtn,
              "bg-purple-600 hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-700 dark:active:bg-purple-800 active:bg-purple-800 dark:disabled:bg-purple-800 disabled:bg-purple-800 font-semibold text-lg"
            )}
            disabled={isLoading}
          >
            {isLoading ? <Loader loadingText="Signing In..." /> : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default SignInClient;
