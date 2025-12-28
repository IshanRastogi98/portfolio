"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const ContactClient = ({ profile }) => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    // simulate backend call
    setTimeout(() => {
      setLoading(false);
      toast.success("Message sent successfully!");
      setEmail("");
      setMsg("");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-purple-700/40 blur-3xl rounded-full -translate-x-1/3 -translate-y-1/3"></div>
      <section
        className="
          w-full min-h-screen relative flex items-center justify-center 
          overflow-hidden px-6 py-24 md:py-32
        "
      >
        {/* Glow Backgrounds */}
        <div className="absolute bottom-50 -right-10 w-64 h-64 md:w-80 md:h-80 bg-blue-600/40 blur-3xl rounded-full translate-x-1/4 translate-y-1/4"></div>

        {/* Glass Card */}
        <div
          className="
            relative z-10 max-w-4xl w-full p-8 sm:p-10 md:p-14 
            rounded-3xl bg-white/10 backdrop-blur-2xl 
            border border-white/20 shadow-2xl
          "
        >
          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-purple-200 mb-8 drop-shadow-lg">
            Contact Me
          </h1>

          {/* Paragraphs */}
          <p className="text-lg sm:text-xl leading-relaxed text-gray-200 mb-6">
            I’m{" "}
            <span className="text-purple-300 font-semibold">Ishan Rastogi</span>
            , a dedicated Full-Stack Developer focused on building smooth,
            modern, and thoughtfully crafted digital experiences. I enjoy
            turning complex ideas into clean, functional, and visually engaging
            products.
          </p>

          {/* Contact Form */}
          <h2 className="text-3xl sm:text-4xl font-bold text-purple-300 mb-6 mt-12">
            Reach out to me
          </h2>

          <form className="space-y-6" onSubmit={onSubmit}>
            {/* Email */}
            <div>
              <label className="text-lg text-purple-200 font-semibold mb-2 block">
                Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full placeholder:select-none px-5 py-3 rounded-2xl bg-white/10 border border-white/20 
                  focus:border-purple-400 outline-none text-gray-100 
                  placeholder-gray-400 shadow-lg
                "
                placeholder="your@email.com"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-lg text-purple-200 font-semibold mb-2 block">
                Message
              </label>
              <textarea
                required
                rows="5"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                className="
                  w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 
                  focus:border-purple-400 outline-none text-gray-100 
                  placeholder-gray-400 shadow-lg resize-none
                "
                placeholder="Write your message..."
              ></textarea>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="
                relative w-full py-4 text-lg font-semibold rounded-2xl 
                bg-white/20 border border-white/30
                backdrop-blur-xl hover:bg-white/30 transition
                shadow-xl overflow-hidden
              "
            >
              {/* Frostify Hover Layer */}
              <span
                className="
                absolute inset-0 opacity-0 hover:opacity-20 
                bg-white/40 blur-xl transition
              "
              ></span>

              {/* Loader OR Text */}
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-6 h-6 border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
                  Sending...
                </div>
              ) : (
                "Send Message"
              )}
            </motion.button>
          </form>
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
