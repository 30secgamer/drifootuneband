"use client";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="h-screen w-full relative overflow-hidden text-white">
      <Navbar />

      {/* 🎥 BACKGROUND (OPTIMIZED) */}
     {/* 🎥 VIDEO BACKGROUND (ALL DEVICES SAME VIDEO - OPTIMIZED) */}
<div className="absolute inset-0 overflow-hidden">

  <video
    autoPlay
    loop
    muted
    playsInline
    preload="metadata"
    className="w-full h-full object-cover"
    style={{ willChange: "transform" }}
  >
    <source src="/videos/concert.mp4" type="video/mp4" />
  </video>

</div>

      {/* 🔥 OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/60 to-black/95"></div>

      {/* ✨ LIGHT EFFECT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_60%)]"></div>

      {/* 🎸 CONTENT */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

        {/* 🔥 BAND NAME */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="
            text-4xl
            sm:text-6xl
            md:text-8xl
            font-black
            tracking-[0.3em]
            leading-tight
          "
        >
          DRIFOOTUNE
        </motion.h1>

        {/* 🎤 TAGLINE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.4 }}
          className="
            mt-5
            text-xs
            sm:text-sm
            md:text-base
            text-gray-400
            tracking-[0.3em]
          "
        >
          LIVE MUSIC • RAW ENERGY • PURE VIBE
        </motion.p>

        {/* 🎟️ CTA */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="
            mt-12
            px-10
            py-3
            bg-white/10
            border border-white/30
            text-white
            tracking-[0.3em]
            uppercase
            text-xs sm:text-sm
            backdrop-blur-md
            transition-all duration-300
            hover:bg-white hover:text-black hover:border-white
          "
        >
          Book Now
        </motion.button>

      </div>

      {/* 🔻 BOTTOM FADE */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>

    </main>
  );
}