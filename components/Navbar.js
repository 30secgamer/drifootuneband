"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "HOME", link: "/" },
    { name: "ARTISTS", link: "/artists" },
    { name: "MEDIA", link: "/media" },
    { name: "SHOWS", link: "/shows" },
    { name: "BOOKING", link: "/booking" },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 py-4">

        {/* 🎸 LOGO */}
        <h1 className="text-sm tracking-[0.4em] font-semibold">
          DRIFOOTUNE
        </h1>

        {/* 🧭 DESKTOP MENU */}
        <div className="hidden md:flex gap-10 text-xs tracking-[0.3em]">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="relative group"
            >
              {item.name}

              {/* 🔥 underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* 📱 MOBILE BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-xl"
        >
          ☰
        </button>
      </div>

      {/* 📱 MOBILE MENU */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-6 pb-6 text-sm tracking-[0.3em] bg-black/90 backdrop-blur-md">
          {menuItems.map((item) => (
            <a key={item.name} href={item.link}>
              {item.name}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}