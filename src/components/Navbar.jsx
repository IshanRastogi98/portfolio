// "use client";
// import React, { useState } from "react";
// import {
//   FaHome,
//   FaUser,
//   FaCode,
//   FaProjectDiagram,
//   FaEnvelope,
//   FaBars,
//   FaTimes,
// } from "react-icons/fa";
// import { MobileNavLink, NavLink } from "./NavLink";
// const Navbar = () => {
//   const [open, setOpen] = useState(false);

//   const links = [
//     { name: "home", icon: <FaHome /> },
//     { name: "about", icon: <FaUser /> },
//     { name: "skills", icon: <FaCode /> },
//     { name: "projects", icon: <FaProjectDiagram /> },
//     { name: "contact", icon: <FaEnvelope /> },
//   ];

//   return (
//     <header className="sticky top-0 left-0 w-full z-50 py-5 px-8 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
//       {/* Logo */}
//       <div className="text-3xl font-bold text-purple-300 drop-shadow-md">
//         Ishan Rastogi
//       </div>

//       {/* Desktop Menu */}
//       <nav className="hidden md:flex space-x-6 text-lg font-medium">
//         {links.map((item) => (
//           <NavLink
//             key={item.name}
//             href={`/${item.name === "home" ? "" : item.name}`}
//           >
//             {item.name}
//           </NavLink>
//         ))}
//       </nav>

//       {/* Mobile Toggle Button */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="md:hidden text-3xl text-gray-200 transition-all duration-300 active:scale-90"
//       >
//         <span
//           className={`inline-block transition-transform duration-500 ease-in-out ${
//             open ? "rotate-180 scale-90 text-purple-300" : "rotate-0 scale-100"
//           }`}
//         >
//           {open ? <FaTimes /> : <FaBars />}
//         </span>
//       </button>

//       {/* Mobile Dropdown */}
//       {open && (
//         <div className="absolute top-full right-5 mt-3 w-48 p-4 rounded-2xl bg-gray-700/70 backdrop-blur-2xl border border-gray-400/25 shadow-[0_8px_30px_rgba(255,255,255,0.15)] md:hidden flex flex-col gap-3 text-lg animate-slideDown">
//           {links.map((item) => (
//             <MobileNavLink
//               key={item.name}
//               href={`/${item.name === "home" ? "" : item.name}`}
//               onClick={() => setOpen(false)}
//             >
//               <span className="text-xl text-purple-300">{item.icon}</span>
//               <span className="capitalize">{item.name}</span>
//             </MobileNavLink>
//           ))}
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;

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
} from "react-icons/fa";
import { MobileNavLink, NavLink } from "./NavLink";
import { useAuth } from "@/contexts/AuthProvider";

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
    <header className="sticky top-0 left-0 w-full z-100 py-5 px-8 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg">
      {/* Logo */}
      <div className="text-3xl font-bold text-purple-300 drop-shadow-md">
        Ishan Rastogi
      </div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex lg:space-x-6 gap-2 lg:text-lg text-sm font-medium justify-between items-center">
        {links.map((item) => (
          <NavLink
            key={item.name}
            href={`/${item.name === "home" ? "" : item.name}`}
          >
            {item.name}
          </NavLink>
        ))}

        {/* ---- Admin Section ---- */}
      </nav>
      <div className="hidden md:flex space-x-6 lg:text-md text-sm font-medium items-center">
        <div className="flex items-center gap-4 pl-4 border-l border-white/20">
          {user ? (
            <a
              href="/admin/dashboard"
              className="px-2
              lg:px-4 py-2 rounded-xl text-purple-300 font-semibold
              border border-purple-400/40 
              bg-white/5 backdrop-blur-xl
              hover:bg-purple-500/20 hover:border-purple-400 
              transition-all duration-300 active:scale-95
              flex items-center gap-2
            "
            >
              <FaTachometerAlt className="text-purple-300" />
              Dashboard
            </a>
          ) : (
            <a
              href="/admin/sign-in"
              className="px-2
              lg:px-4 py-2 rounded-xl text-purple-300 font-semibold
              border border-purple-400/40 
              bg-white/5 backdrop-blur-xl
              hover:bg-purple-500/20 hover:border-purple-400 
              transition-all duration-300 active:scale-95
              flex items-center gap-2
            "
            >
              <FaSignInAlt className="text-purple-300" />
              Sign In
            </a>
          )}
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-3xl text-gray-200 transition-all duration-300 active:scale-90"
      >
        <span
          className={`inline-block transition-transform duration-500 ease-in-out ${
            open ? "rotate-180 scale-90 text-purple-300" : "rotate-0 scale-100"
          }`}
        >
          {open ? <FaTimes /> : <FaBars />}
        </span>
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-full right-5 mt-3 w-52 p-4 rounded-2xl bg-gray-700/70 backdrop-blur-2xl border border-gray-400/25 shadow-[0_8px_30px_rgba(255,255,255,0.15)] md:hidden flex flex-col gap-4 text-lg animate-slideDown">
          {/* Main Links */}
          {links.map((item) => (
            <MobileNavLink
              key={item.name}
              href={`/${item.name === "home" ? "" : item.name}`}
              onClick={() => setOpen(false)}
            >
              <span className="text-xl text-purple-300">{item.icon}</span>
              <span className="capitalize">{item.name}</span>
            </MobileNavLink>
          ))}

          {/* Divider */}
          <div className="border-t border-white/20 my-2"></div>

          {/* ---- Admin Links Mobile ---- */}
          {user ? (
            <MobileNavLink
              href="/admin/dashboard"
              onClick={() => setOpen(false)}
            >
              <FaTachometerAlt className="text-purple-300 text-xl" />
              <span className="capitalize">Dashboard</span>
            </MobileNavLink>
          ) : (
            <MobileNavLink
              href="/admin/sign-in"
              onClick={() => setOpen(false)}
            >
              <FaSignInAlt className="text-purple-300 text-xl" />
              <span className="capitalize">Sign In</span>
            </MobileNavLink>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
