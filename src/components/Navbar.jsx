"use client";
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
  FaSignOutAlt, // ✅ NEW
} from "react-icons/fa";
import { MobileNavLink, NavLink } from "./NavLink";
import { useAuth } from "@/contexts/AuthProvider";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth(); // ✅ logout
  const router = useRouter();

  const links = [
    { name: "home", icon: <FaHome /> },
    { name: "about", icon: <FaUser /> },
    { name: "skills", icon: <FaCode /> },
    { name: "projects", icon: <FaProjectDiagram /> },
    { name: "contact", icon: <FaEnvelope /> },
  ];

  /* ---------------- LOGOUT HANDLER ---------------- */
  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      router.replace("/");
    } catch (err) {
      toast.error("Failed to log out");
    }
  };

  return (
    <header className="sticky top-0 left-0 w-full z-100 py-5 px-8 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      {/* Logo */}
      <div className="text-3xl font-bold text-purple-300 drop-shadow-md">
        Ishan Rastogi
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
            <a
              href="/admin/dashboard"
              className="
                px-4 py-2 rounded-xl text-purple-300 font-semibold
                border border-purple-400/40 bg-white/5 backdrop-blur-xl
                hover:bg-purple-500/20 hover:border-purple-400
                transition-all duration-300 active:scale-95
                flex items-center gap-2
              "
            >
              <FaTachometerAlt />
              Dashboard
            </a>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="
                px-4 py-2 rounded-xl font-semibold
                text-red-300 border border-red-400/40
                bg-white/5 backdrop-blur-xl
                hover:bg-red-500/20 hover:border-red-400
                transition-all duration-300 active:scale-95
                flex items-center gap-2
              "
            >
              <FaSignOutAlt />
              Logout
            </button>
          </>
        ) : (
          <a
            href="/auth"
            className="
              px-4 py-2 rounded-xl text-purple-300 font-semibold
              border border-purple-400/40 bg-white/5 backdrop-blur-xl
              hover:bg-purple-500/20 hover:border-purple-400
              transition-all duration-300 active:scale-95
              flex items-center gap-2
            "
          >
            <FaSignInAlt />
            Sign In
          </a>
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
                <FaTachometerAlt className="text-purple-300 text-xl" />
                Dashboard
              </MobileNavLink>

              <button
                onClick={() => {
                  setOpen(false);
                  handleLogout();
                }}
                className="
                  flex items-center gap-3 text-left
                  text-red-300 hover:text-red-200
                  transition-colors
                "
              >
                <FaSignOutAlt className="text-xl" />
                Logout
              </button>
            </>
          ) : (
            <MobileNavLink href="/admin/sign-in" onClick={() => setOpen(false)}>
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
