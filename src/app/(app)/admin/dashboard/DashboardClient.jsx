"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import StatsCard from "@/components/StatsCard";
import ProfileForm from "./profile/ProfileForm";
const DashboardClient = ({ profileData }) => {
  const [showProfileForm, setShowProfileForm] = useState(false);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <StatsCard title="Total Projects" value="06" color="purple" />
        <StatsCard title="Skills" value="15+" color="blue" />
        <StatsCard title="Years of Experience" value="2+" color="pink" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="
            mt-12 p-6 md:p-10 rounded-3xl
            bg-white/10 backdrop-blur-2xl
            border border-white/20 shadow-2xl
            hover:bg-white/20 transition-all
          "
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-purple-200">
          Portfolio Controls
        </h2>
        <p className="text-sm text-gray-300 mb-6">
          Quickly manage the content that appears on your live portfolio.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
          <button className="py-4 px-4 bg-purple-600 hover:bg-purple-700 rounded-xl transition-all text-left font-semibold">
            Add New Project
            <p className="text-xs text-purple-100/80 font-normal">
              Create a new project card for your Projects section.
            </p>
          </button>
          <button className="py-4 px-4 bg-blue-600 hover:bg-blue-700 rounded-xl transition-all text-left font-semibold">
            Edit Existing Projects
            <p className="text-xs text-blue-100/80 font-normal">
              Update title, tech stack, description, or links.
            </p>
          </button>
          <button className="py-4 px-4 bg-pink-600 hover:bg-pink-700 rounded-xl transition-all text-left font-semibold">
            Add New Skill
            <p className="text-xs text-pink-100/80 font-normal">
              Add a new technology or tool to your skills list.
            </p>
          </button>
          <button className="py-4 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all text-left font-semibold">
            Edit Skills
            <p className="text-xs text-indigo-100/80 font-normal">
              Reorder, rename, or remove existing skills.
            </p>
          </button>
          <button
            onClick={() => setShowProfileForm(true)}
            className="py-4 px-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all text-left font-semibold sm:col-span-2"
          >
            Edit My Info
            <p className="text-xs text-emerald-100/80 font-normal">
              Update your name, headline, bio, and social/profile links.
            </p>
          </button>
        </div>
      </motion.div>
      {showProfileForm && (
        <>
          <ProfileForm
            initialData={profileData}
            setShowProfileForm={setShowProfileForm}
          />
        </>
      )}
    </div>
  );
};
export default DashboardClient;
