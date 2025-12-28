"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Footer from "@/components/Footer";
// import Footer from "@/components/Footer";
// import Footer from "@/components/Footer";

const AboutMeClient = ({ data }) => {
  const dpUrl = "/display-picture.webp";
  const [dpLoaded, setDpLoaded] = useState(false);
  const [profile] = useState(data);
  const [markdown, setMarkdown] = useState(data.about_generated_md);

  // ------- SKILL LIST ARRAY (TradingView-style Marquee) -------

  const marqueeSkills = [
    { icon: <FaReact />, label: "React" },
    { icon: <SiNextdotjs />, label: "Next.js" },
    { icon: <SiJavascript />, label: "JavaScript" },
    { icon: <SiTailwindcss />, label: "TailwindCSS" },
    { icon: <FaNodeJs />, label: "Node.js" },
    { icon: <SiExpress />, label: "Express" },
    { icon: <SiMongodb />, label: "MongoDB" },
    { icon: <FaPython />, label: "Python" },
  ];

  // pre-load DP to fade in nicely
  useEffect(() => {
    const img = new Image();
    img.src = dpUrl;
    img.onload = () => setDpLoaded(true);
  }, [dpUrl]);

  return (
    <div className="min-h-screen relative bg-[#0b0f15] text-white">
      <Navbar />

      {/* ===== Ambient background blobs ===== */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute top-32 right-12 w-72 h-72 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-3xl" />

      {/* ================================================= */}
      {/* ABOUT CARD (single responsibility: about data) */}
      {/* ================================================= */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24">
        <div
          className="
      rounded-[28px]
      bg-gradient-to-br from-white/12 via-white/6 to-white/3
      backdrop-blur-md
      border border-white/20
      shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
      shadow-[0_8px_40px_rgba(0,0,0,0.35)]
      px-6 md:px-10 py-10
    "
        >
          {/* ===== IMAGE WITH BLOB ===== */}
          <div className="relative flex justify-center">
            <div className="scale-70 relative w-[220px] h-[220px] md:w-[360px] md:h-[360px] lg:w-[460px] lg:h-[460px]">
              {/* soft background blob */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-700/35 to-fuchsia-500/20 blur-3xl -z-20" />

              <div className="absolute inset-0 flex justify-center items-center">
                <DotLottieReact
                  src="https://lottie.host/babdc2a2-4b03-4aa3-bb5d-176b744ec355/alpgV6bgyd.lottie"
                  loop
                  autoplay
                  className="w-full h-full"
                />
              </div>

              <img
                src={dpUrl}
                alt="Ishan Rastogi"
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
            rounded-full object-cover
            w-[110px] h-[110px] md:w-[170px] md:h-[170px] lg:w-64 lg:h-64
            ring-4 ring-white/20
            shadow-[0_10px_40px_rgba(0,0,0,0.45)]
            transition-transform duration-500 hover:scale-105
            ${dpLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                style={{ backdropFilter: "blur(4px)" }}
                loading="eager"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="mt-2 md:mt-6 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* ===== INFO GLASS CARDS ===== */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Full-Stack Developer",
              "B.Tech CSE @ IIIT Bhopal",
              "MERN + TypeScript",
              "Agentic AI Systems",
            ].map((text) => (
              <div
                key={text}
                className="
            rounded-xl
            bg-gradient-to-br from-white/14 via-white/8 to-white/4
            backdrop-blur-sm
            border border-white/20
            shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]
            px-4 py-3 text-sm text-center text-gray-200
          "
              >
                {text}
              </div>
            ))}
          </div>

          {/* ===== MORE ABOUT ME ===== */}
          <h2 className="mt-14 text-xl font-semibold text-center text-white/90">
            More About Me
          </h2>

          {/* ===== MARKDOWN CONTENT ===== */}
          <div
            className="
        mt-6 rounded-2xl
        bg-gradient-to-br from-white/10 via-white/6 to-white/3
        backdrop-blur-sm
        border border-white/20
        shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]
        p-6 md:p-8
      "
          >
            <article
              className="
          prose prose-zinc dark:prose-invert max-w-none
          prose-p:leading-relaxed
          prose-ul:pl-6
          prose-li:my-1
        "
            >
              {markdown ? (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {markdown}
                </ReactMarkdown>
              ) : (
                <p className="text-zinc-400 italic">Content coming soon…</p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}
      <footer className="relative z-10 mt-24 border-t border-white/10">
        <Footer
          links={{
            insta_url: profile.insta_url,
            linked_in: profile.linked_in,
            git_hub: profile.git_hub,
          }}
        />
      </footer>
    </div>
  );
};

/* --- Reusable List Item Component with Hover Effect (still available) --- */
export const ListItem = ({ icon, text }) => (
  <div className="flex items-center space-x-3 group p-2 rounded-lg transition-all duration-300 hover:bg-white/5 hover:translate-x-1">
    <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
      {icon}
    </span>
    <span className="text-gray-300 font-medium transition-colors duration-300 group-hover:text-white">
      {text}
    </span>
  </div>
);

export default AboutMeClient;
