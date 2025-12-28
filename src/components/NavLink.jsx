"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className="relative px-1 py-1 group">
      <span
        className={`capitalize text-gray-200 hover:text-purple-300 transition-colors duration-300 tracking-tight ${
          isActive ? "text-purple-400" : ""
        }`}
      >
        {children}
      </span>
      {/* <span
        className={`absolute bottom-0 left-0 h-0.5 bg-orange-400 transition-all duration-300 ease-out 
          ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
      /> */}
    </Link>
  );
}

export function MobileNavLink({ href, children, onClick }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center font-medium gap-3 px-4 py-3 rounded-xl bg-white/5 text-gray-100 shadow-sm hover:bg-white/20 hover:shadow-md hover:text-purple-200 transition-all duration-300 
         ${
           isActive
             ? "text-purple-400 drop-shadow-[0_0_8px_rgba(255,165,90,0.4)]"
             : "text-slate-300 group-hover:text-white"
         }
      `}
    >
      {/* "Glare" Effect Gradient - Subtle sheen that moves on hover */}
      {/* <div
        className={`
          absolute inset-0 -z-10 bg-linear-to-r from-transparent via-white/5 to-transparent
           group-hover:translate-x-full transition-transform duration-700 ease-in-out
        `}
      /> */}

      {/* Text Content */}
      <span className={`flex items-center justify-center gap-2`}>
        {children}
      </span>
    </Link>
  );
}
