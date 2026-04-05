"use client";
import Navbar from "../../components/Navbar";
import { motion } from "framer-motion";
import { AiOutlineUser, AiOutlineMail, AiOutlinePhone, AiOutlineCalendar, AiOutlineMessage } from "react-icons/ai";

export default function BookingPage() {
  return (
    
    <main className="min-h-screen w-full bg-gradient-to-b from-black via-gray-900 to-black text-white flex flex-col items-center px-5 py-10">
       <Navbar />
      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest text-center mb-6 drop-shadow-lg"
      >
        Book DRIFOOTUNE
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center text-gray-300 max-w-2xl mb-12 text-sm sm:text-base md:text-lg"
      >
        Book the full band for your next event. Fill in the details below and we'll get back to you with availability and pricing.
      </motion.p>

      {/* Booking Form */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-3xl bg-gray-900/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl flex flex-col gap-6"
      >
        {/* Name */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlineUser className="text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
          />
        </div>

        {/* Email */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlineMail className="text-gray-400 text-xl" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
          />
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlinePhone className="text-gray-400 text-xl" />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
          />
        </div>

        {/* Event Date */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlineCalendar className="text-gray-400 text-xl" />
          <input
            type="date"
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
          />
        </div>

        {/* Event Type */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlineMessage className="text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Event Type (Wedding, Party, Corporate...)"
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none text-base sm:text-lg"
          />
        </div>

        {/* Additional Details */}
        <div className="flex items-start gap-3 bg-gray-800 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500 transition">
          <AiOutlineMessage className="text-gray-400 text-xl mt-1" />
          <textarea
            placeholder="Tell us more about your event..."
            rows={4}
            className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none resize-none text-base sm:text-lg"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-4 px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-semibold tracking-wide uppercase shadow-lg transition-all duration-300 text-lg sm:text-xl"
        >
          Submit Booking
        </motion.button>
      </motion.form>
    </main>
  );
}