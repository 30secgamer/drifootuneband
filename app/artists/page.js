"use client";

import Navbar from "../../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Artists() {
  const [artists, setArtists] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchArtists() {
      try {
        const res = await fetch("/api/artists");
        const data = await res.json();
        setArtists(data);
      } catch (err) {
        console.error("Failed to fetch artists:", err);
      }
    }
    fetchArtists();
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white scroll-smooth">
      <Navbar />

      {/* HEADER */}
      <div className="pt-24 pb-12 text-center px-6">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-widest text-amber-400">
          ARTISTS
        </h1>
        <p className="mt-2 text-gray-400 tracking-wide text-sm sm:text-base">
          THE SOUL OF DRIFOOTUNE
        </p>
      </div>

      {/* GRID */}
      <div className="px-4 sm:px-6 pb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {artists.map((artist, i) => (
          <motion.div
            key={artist._id}
            onClick={() => setSelected(artist)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="cursor-pointer rounded-2xl overflow-hidden border border-white/10 bg-gray-800 hover:border-amber-400 transition-all duration-300 shadow-lg shadow-black/40"
          >
            {/* IMAGE */}
            <div className="relative h-64 sm:h-72 overflow-hidden rounded-t-2xl">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>

            {/* TEXT */}
            <div className="p-4 text-center">
              <h2 className="text-lg sm:text-xl font-semibold text-amber-400">
                {artist.name}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {artist.instrument}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 px-4 overflow-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-md sm:max-w-3xl w-full bg-gray-900 border border-amber-400 rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* IMAGE */}
              <div className="h-64 sm:h-96 w-full overflow-hidden">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              {/* DETAILS */}
              <div className="p-6 text-center">
                <h2 className="text-2xl sm:text-3xl font-bold text-amber-400">
                  {selected.name}
                </h2>
                <p className="text-sm sm:text-base text-gray-400 mt-1">
                  {selected.instrument}
                </p>
                <p className="mt-4 text-gray-300 leading-relaxed">{selected.desc}</p>
                <button
                  onClick={() => setSelected(null)}
                  className="mt-6 px-6 py-2 border border-amber-400 text-xs sm:text-sm tracking-wide hover:bg-amber-400 hover:text-black rounded-full transition"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}