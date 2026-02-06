"use client";
import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/contactSchema";
import emailjs from "@emailjs/browser";

const RATE_LIMIT_MS = 60 * 1000; // 1 minute

const ContactClient = ({ profile }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
  }, []);

  const canSendMessage = () => {
    const lastSent = localStorage.getItem("contact_last_sent");
    if (!lastSent) return true;
    return Date.now() - Number(lastSent) > RATE_LIMIT_MS;
  };

  const onSubmit = async (data) => {
    if (!canSendMessage()) {
      toast.error("Please wait before sending another message.");
      return;
    }

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_email: data.email,
          message: data.message,
        }
      );

      toast.success("Message sent successfully!");
      localStorage.setItem("contact_last_sent", Date.now().toString());
      reset();
    } catch (error) {
      if (process.env.NODE_ENV === "development") console.error("Error sending message:", error);
      toast.error("Failed to send message");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d12] text-white selection:bg-purple-500/30">
      <Navbar />

      <section className="relative w-full px-4 md:px-10 py-28 overflow-hidden">
        {/* Ambient Background Glow (Consistent with Skills page) */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[180px]" />

        {/* Floating Decoration Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-10 w-2 h-2 bg-purple-400 rounded-full blur-[2px] opacity-40 animate-pulse" />
          <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-indigo-400 rounded-full blur-[2px] opacity-30 animate-bounce" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          {/* Heading - Matching "Tech Arsenal" style */}
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-500 mb-6"
            >
              Get In Touch
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
            >
              Have a project in mind or just want to say hi? I&apos;m always open to discussing new projects and creative ideas.
            </motion.p>
          </div>

          {/* Glass Form Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 md:p-10 w-full max-w-3xl 2xl:max-w-4xl border border-white/5 rounded-3xl bg-white/[0.02] backdrop-blur-md shadow-2xl"
          >
            <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-purple-300/80 uppercase tracking-widest ml-1">
                  Your Email
                </label>
                <input
                  {...register("email")}
                  className={`
                    w-full px-5 py-4 rounded-2xl bg-white/[0.03] border transition-all duration-300
                    ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-purple-500/50'}
                    outline-none text-gray-100 placeholder-gray-600
                  `}
                  placeholder="hello@example.com"
                />
                {errors.email && (
                  <span className="text-red-400 text-xs ml-1">{errors.email.message}</span>
                )}
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-purple-300/80 uppercase tracking-widest ml-1">
                  Message
                </label>
                <textarea
                  rows="5"
                  {...register("message")}
                  className={`
                    w-full px-5 py-4 rounded-2xl bg-white/[0.03] border transition-all duration-300 resize-none
                    ${errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-purple-500/50'}
                    outline-none text-gray-100 placeholder-gray-600
                  `}
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <span className="text-red-400 text-xs ml-1">{errors.message.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="
                  w-full py-4 rounded-2xl font-bold text-white
                  bg-gradient-to-r from-purple-600/80 to-indigo-600/80
                  border border-white/10 backdrop-blur-sm
                  hover:from-purple-600 hover:to-indigo-600
                  transition-all duration-300 shadow-lg shadow-purple-500/10
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Engaging Satellites...</span>
                  </div>
                ) : (
                  "Transmit Message"
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer
        links={{
          insta_url: profile.insta_url,
          linked_in: profile.linked_in,
          git_hub: profile.git_hub,
        }}
      />
    </div>
  );
};

export default ContactClient;