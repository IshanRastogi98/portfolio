"use client";

import AboutHero from "@/components/about/AboutHero";
import IdentityLinks from "@/components/about/IdentityLinks";
import AboutStory from "@/components/about/AboutStory";
import TechFootprint from "@/components/about/TechFootprint";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import JourneySection from "@/components/landing-page/JourneySection";


const AboutClient = ({ data: profile }) => {
  console.log(profile);

  return (
    <div className="relative min-h-screen bg-[#0b0f15] text-white overflow-clip">
      <Navbar />

      {/* ===== Ambient background blobs ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-purple-400 rounded-full blur-[2px] opacity-40 animate-pulse" />
        <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-indigo-400 rounded-full blur-[2px] opacity-30 animate-bounce" />
      </div>
      {/* atmospheric blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-purple-700/25 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-10 w-80 h-80 rounded-full bg-blue-600/20 blur-3xl" />

      {/* ===== HERO ===== */}
      <AboutHero profile={profile} />

      {/* ===== EXPERIENCE ===== */}
      {/* <ExperienceTimeline experience={profile.journey ?? MOCK_EXPERIENCE} /> */}
      <JourneySection
        id="main-content"
        experienceData={profile?.journey}
      />

      {/* ===== LEETCODE ===== */}
      {/* <LeetCodeSection username={username} /> */}

      {/* ===== STORY ===== */}
      <AboutStory markdown={profile.about_generated_md} />

      {/* ===== TECH ===== */}
      <TechFootprint experience={profile.journey} />

      {/* ===== LINKS ===== */}
      <IdentityLinks profile={profile} />

      <Footer
        links={{
          linked_in: profile.linked_in,
          git_hub: profile.git_hub,
          insta_url: profile.insta_url,
        }}
      />
    </div>
  );
};

export default AboutClient;