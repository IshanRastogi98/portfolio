"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCode,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaSignInAlt,
  FaTachometerAlt,

} from "react-icons/fa";
import { MobileNavLink, NavLink } from "./NavLink";
import { useAuth } from "@/contexts/AuthProvider";
import LogoutBtn from "./auth/LogoutBtn";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  const links = [
    { name: "home", icon: <FaHome /> },
    { name: "about", icon: <FaUser /> },
    { name: "skills", icon: <FaCode /> },
    { name: "projects", icon: <FaProjectDiagram /> },
    { name: "contact", icon: <FaEnvelope /> },
  ];



  return (
    <header className="sticky top-0 left-0 w-full z-105 py-5 px-8 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      {/* Logo */}
      <div className="text-3xl font-bold text-purple-300 drop-shadow-md">
        <Link href="/">
          Ishan Rastogi
        </Link>
      </div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex lg:space-x-6 gap-2 lg:text-lg text-sm font-medium items-center">
        {links.map((item) => (
          <NavLink
            key={item.name}
            href={`/${item.name === "home" ? "" : item.name}`}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* ---- Admin Section (Desktop) ---- */}
      <div className="hidden md:flex space-x-4 lg:text-md text-sm font-medium items-center pl-4 border-l border-white/20">
        {user ? (
          <>
            {/* Dashboard */}
            <Link href="/admin/dashboard">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "relative overflow-hidden flex items-center gap-2.5 px-5 py-2",
                  "rounded-xl font-bold text-sm tracking-tight",
                  "text-purple-300 border border-purple-500/20",
                  "bg-slate-900/70",
                  "hover:bg-purple-500/10 hover:border-purple-500/50",
                  "hover:text-purple-100 shadow-lg shadow-purple-500/5",
                  "transition-all duration-300 group",
                  "transform-gpu will-change-transform"
                )}

              >
                {/* Subtle background glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <LayoutDashboard className="w-4 h-4 text-purple-400 group-hover:rotate-3 transition-transform" />

                <span className="relative z-10">Dashboard</span>
              </motion.div>
            </Link>

            <LogoutBtn />
          </>
        ) : (
          <Link
            href="/auth"
            className="px-4 py-2 rounded-xl text-purple-300 font-semibold border border-purple-400/40 bg-white/5 hover:bg-purple-500/20 hover:border-purple-400 transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            <FaSignInAlt />
            Sign In
          </Link>
        )}
      </div>

      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-3xl text-gray-200 active:scale-90"
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-full right-5 mt-3 w-56 p-4 rounded-2xl bg-gray-700/70 backdrop-blur-2xl border border-gray-400/25 shadow-xl md:hidden flex flex-col gap-4 text-lg animate-slideDown">
          {links.map((item) => (
            <MobileNavLink
              key={item.name}
              href={`/${item.name === "home" ? "" : item.name}`}
              onClick={() => setOpen(false)}
            >
              <span className="text-purple-300 text-xl">{item.icon}</span>
              <span className="capitalize">{item.name}</span>
            </MobileNavLink>
          ))}

          <div className="border-t border-white/20 my-2" />

          {user ? (
            <>
              <MobileNavLink
                href="/admin/dashboard"
                onClick={() => setOpen(false)}
              >
                <LayoutDashboard className="text-purple-300 text-xl" />
                Dashboard
              </MobileNavLink>

              <LogoutBtn />
            </>
          ) : (
            <MobileNavLink href="/auth" onClick={() => setOpen(false)}>
              <FaSignInAlt className="text-purple-300 text-xl" />
              Sign In
            </MobileNavLink>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
