"use client";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { handleBoxTilt, resetTilt } from "@/helpers/cardTiltHandler";
import Footer from "../../components/Footer";
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import { getProfile } from "@/firestore/profile";

const page = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const boxRef = useRef(null);
  const dpUrl = "/display-picture.webp";
  const [dpLoaded, setDpLoaded] = useState(false);

  // ------- SKILL LIST ARRAY --------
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
  const fetchProfile = async () => {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = dpUrl;
    img.onload = () => setDpLoaded(true);
  }, [dpUrl]);

  return (
    <div className="min-h-screen relative bg-[#0b0f15] text-white">
      <Navbar />

      {/* Decorative blurred blobs (pointer-events-none so they don't capture touches) */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-purple-700/30 to-indigo-600/20 blur-2xl opacity-70"></div>
      <div className="pointer-events-none absolute top-10 right-8 w-48 h-48 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-sky-600/25 to-blue-400/18 blur-2xl opacity-60"></div>
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-pink-600/18 blur-2xl opacity-50"></div>

      <section
        id="hero"
        className="w-full relative min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-12 py-12 items-center"
      >
        {/* ========== LEFT: Text content ========== */}
        <div className="z-20 flex flex-col gap-4 md:gap-6 px-2 md:px-8">
          <div className="flex items-center gap-3 text-sm md:text-base text-gray-300 font-light -mb-3">
            <span>Hello</span>
            <span className="text-purple-400 font-medium">I am</span>
          </div>

          {/* Name - large, responsive */}
          <div className="font-extrabold leading-tight">
            <div className="text-[clamp(2.25rem,4.8vw,5.5rem)] md:text-[clamp(3rem,5.2vw,6.5rem)] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
              ISHAN
            </div>
            <div className="text-[clamp(2.25rem,4.8vw,5.5rem)] md:text-[clamp(3rem,5.2vw,6.5rem)] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white">
              RASTOGI
            </div>
          </div>

          {/* Tagline */}
          <p className="mt-2 text-[0.95rem] md:text-lg text-gray-300 max-w-xl">
            Full-Stack Developer • MERN • Agentic AI • B.Tech CSE @ IIIT Bhopal
          </p>

          {/* Short micro-bio */}
          <p className="text-sm md:text-base text-gray-400 max-w-xl leading-relaxed">
            I build scalable web apps and intelligent systems — focused on clean
            frontends, robust backends, and practical ML/RL integrations. I love
            transforming ideas into shipping products.
          </p>

          {/* Optional small CTA / skill chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "React",
              "Node.js",
              "MongoDB",
              "Express",
              "TypeScript",
              "Agentic AI",
            ].map((s) => (
              <span
                key={s}
                className="text-xs md:text-sm px-3 py-1 rounded-full bg-white/6 backdrop-blur-sm border border-white/6"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* ========== RIGHT: Lottie blob + Display picture overlay ========== */}
        <div className="relative z-10 flex justify-center items-center py-6 md:py-12">
          {/* container to size the lottie and dp consistently */}
          <div className="relative w-[220px] h-[220px] md:w-[360px] md:h-[360px] lg:w-[460px] lg:h-[460px]">
            {/* soft background blob (underneath lottie) */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-700/30 to-fuchsia-500/18 blur-3xl -z-20" />

            {/* the dotlottie animation */}
            <div className="absolute inset-0 flex justify-center items-center">
              <DotLottieReact
                src={
                  "https://lottie.host/babdc2a2-4b03-4aa3-bb5d-176b744ec355/alpgV6bgyd.lottie"
                }
                loop
                autoplay
                className="w-full h-full"
              />
            </div>

            {/* Display picture overlayed on top of the blob + lottie */}
            <img
              src={dpUrl}
              alt="Ishan Rastogi"
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover
                w-[110px] h-[110px] md:w-[170px] md:h-[170px] lg:w-64 lg:h-64 cursor-pointer hover:scale-105
                ring-4 ring-white/10 shadow-xl transform transition-all duration-500
                ${dpLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ backdropFilter: "blur(6px)" }}
              loading="eager"
              aria-hidden={dpLoaded ? "false" : "true"}
            />
          </div>
        </div>
      </section>

      {/* ====== SKILLS MARQUEE ====== */}
      <div className="relative marquee-wrapper overflow-hidden w-full my-12">
        <div className="marquee flex gap-6">
          {marqueeSkills.concat(marqueeSkills).map((skill, index) => (
            <div
              key={index}
              className="
          flex items-center gap-2 px-5 py-2
          bg-white/5 border border-white/10 backdrop-blur-xl
          rounded-full shadow-md shadow-black/20 hover:bg-white/10 transition-colors
        "
            >
              <span className="text-xl md:text-2xl">{skill.icon}</span>
              <span className="text-gray-200">{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Optional fade edges like TradingView */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0b0f15] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0b0f15] to-transparent"></div>
      </div>

      {/* colour transition layer */}
      <div className="relative w-full pointer-events-none h-4">
        <div
          className="z-50 backdrop-blur-sm
      absolute inset-x-0 -top-1 h-10
      bg-linear-to-b
      from-[#0b0f15]/90
      via-45%
      to-transparent
    "
        />
      </div>

      {/* Final CTAs */}
      <section
        className="
    relative 
    min-h-[calc(100vh-80px)]
    flex items-center justify-center text-center
    bg-cover bg-center bg-no-repeat
    bg-fixed sm:bg-scroll
    px-4
  "
        style={{ backgroundImage: "url('/hero-bg.webp')" }}
      >
        {/* Background Blur */}
        <div className="absolute inset-0 bg-white/10 backdrop-blur-lg"></div>

        {/* Responsive Glow Blobs */}
        <div className="absolute w-48 h-48 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-blue-700/60 blur-3xl rounded-full bottom-5 right-5"></div>

        {/* Responsive GLASS PANEL */}
        <div
          ref={boxRef}
          onMouseMove={(e) => handleBoxTilt(e, boxRef)}
          onMouseLeave={(e) => resetTilt(boxRef)}
          className="
          transition-transform duration-200 ease-out will-change-transform
      relative z-10 
      p-6 sm:p-8 md:p-10 
      max-w-xl sm:max-w-2xl md:max-w-3xl 
      w-full 
      rounded-2xl sm:rounded-3xl 
      bg-white/10 backdrop-blur-xl 
      border border-white/20 shadow-2xl
    "
        >
          {/* Responsive Heading */}
          <h1
            className="
        text-3xl sm:text-4xl md:text-6xl 
        font-extrabold tracking-wide mb-4 sm:mb-6 
        text-purple-200 drop-shadow-lg
      "
          >
            Let's Connect
          </h1>

          {/* Responsive Subtext */}
          <p
            className="
        text-lg sm:text-xl md:text-2xl 
        text-gray-200 mb-6 sm:mb-10 
        leading-relaxed drop-shadow
      "
          >
            I'd be glad to hear from{" "}
            <span className="text-purple-300 font-semibold">YOU</span>
          </p>

          {/* RESPONSIVE CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center">
            {/* LinkedIn */}
            <Link
              href={
                profile?.linked_in ? profile.linked_in : "https://linkedin.com"
              }
              className="
          group flex items-center gap-2 
          bg-blue-600 
          text-white font-semibold py-3 px-6 sm:px-8 
          rounded-full text-lg sm:text-xl shadow-lg
          transition-all duration-500 transform hover:scale-105
          hover:bg-white/20 hover:backdrop-blur-xl hover:border hover:border-white/30
          hover:saturate-200 hover:shadow-blue-500/40
        "
            >
              View My Profile
              <span
                className="
            text-2xl sm:text-3xl 
            transition-all duration-500 
            group-hover:text-blue-700 group-hover:bg-white 
            p-1 rounded
          "
              >
                <FaLinkedin />
              </span>
            </Link>

            {/* GitHub */}
            <Link
              href={profile?.git_hub ? profile.git_hub : "https://github.com"}
              className="
          group flex items-center gap-3 
          bg-purple-600 
          text-white font-semibold py-3 px-6 sm:py-3 sm:px-8 
          rounded-full text-lg sm:text-xl shadow-lg
          transition-all duration-500 transform hover:scale-105
          hover:bg-white/20 hover:backdrop-blur-xl hover:border hover:border-white/30
          hover:saturate-200 hover:shadow-purple-500/40
        "
            >
              View My Work
              <span
                className="
            text-2xl sm:text-3xl 
            transition-all duration-500 
            group-hover:text-gray-700 group-hover:bg-white 
            p-1 rounded-full
          "
              >
                <FaGithub />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer
        links={{
          linked_in: profile?.linked_in
            ? profile.linked_in
            : "https://linkedin.com",
          git_hub: profile?.git_hub ? profile.git_hub : "https://github.com",
          insta_url: profile?.insta_url
            ? profile.insta_url
            : "https://instagram.com",
        }}
      />
    </div>
  );
};

export default page;
