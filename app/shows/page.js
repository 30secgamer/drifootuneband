"use client";
import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ShowsPage() {
  const [shows, setShows] = useState([]);
  const [now, setNow] = useState(new Date());

  // Update "now" every second
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch shows from backend
  useEffect(() => {
    async function fetchShows() {
      try {
        const res = await fetch("/api/shows");
        if (res.ok) {
          const data = await res.json();

          // Ensure venue exists, no need for default time anymore
          data.forEach(show => {
            if (!show.venue) show.venue = "TBA";
          });

          // Sort by date + time
          data.sort(
            (a, b) =>
              new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
          );

          setShows(data);
        } else console.error("Failed to fetch shows");
      } catch (err) {
        console.error("Error fetching shows:", err);
      }
    }

    fetchShows();
  }, []);

  // Helper: calculate countdown
  const getCountdown = (targetDateTime) => {
    const diff = Math.max(new Date(targetDateTime) - now, 0);
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const nextShow = shows[0];
  const nextCountdown = nextShow
    ? getCountdown(`${nextShow.date}T${nextShow.time}`)
    : null;



  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <Navbar />
      {/* Hero Banner */}
      {nextShow && (
        <motion.div
          className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl border border-amber-400"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={nextShow.poster}
            alt={nextShow.title}
            className="w-full h-96 object-cover object-center brightness-75 transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 backdrop-brightness-75">
            <h1 className="text-4xl md:text-6xl font-extrabold text-amber-400 drop-shadow-lg animate-pulse">
              {nextShow.title}
            </h1>
            <p className="text-gray-200 mt-2 text-lg md:text-xl">{nextShow.venue}</p>

            {/* Countdown */}
            <div className="mt-6 flex gap-4 text-white font-mono text-lg md:text-xl">
              <div className="bg-amber-400/30 px-4 py-2 rounded">{nextCountdown.days}d</div>
              <div className="bg-amber-400/30 px-4 py-2 rounded">{nextCountdown.hours}h</div>
              <div className="bg-amber-400/30 px-4 py-2 rounded">{nextCountdown.minutes}m</div>
              <div className="bg-amber-400/30 px-4 py-2 rounded">{nextCountdown.seconds}s</div>
            </div>

            <p className="mt-4 text-gray-300 text-sm md:text-base max-w-xl animate-fadeIn">
              {nextShow.desc}
            </p>

            {/* Show Time */}
            <p className="mt-2 text-gray-400 text-sm">{nextShow.date} | {nextShow.time}</p>
          </div>
        </motion.div>
      )}

      {/* Shows Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {shows.map((show) => {
          const countdown = getCountdown(`${show.date}T${show.time}`);
          return (
            <motion.div
              key={show._id}
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 191, 0, 0.7)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-2xl overflow-hidden border border-amber-400 cursor-pointer transition-all duration-300"
            >
              <div className="h-64 w-full overflow-hidden rounded-t-2xl">
                <img
                  src={show.poster}
                  alt={show.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-4">
                <h2 className="text-xl font-bold text-amber-400">{show.title}</h2>
                <p className="text-sm text-gray-300">{show.date} | {show.time}</p>
                <p className="text-gray-400 text-sm mt-1">{show.venue}</p>
                <p className="mt-2 text-gray-400 text-xs">{show.desc}</p>

                {/* Countdown */}
                <div className="flex gap-2 text-xs text-amber-400 mt-2">
                  <span>{countdown.days}d</span>
                  <span>{countdown.hours}h</span>
                  <span>{countdown.minutes}m</span>
                  <span>{countdown.seconds}s</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}