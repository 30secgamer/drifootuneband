"use client";

import Navbar from "../../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Media() {
  const [mediaItems, setMediaItems] = useState([]);
  const [activeItem, setActiveItem] = useState(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  // Fetch all media from API (uploaded via admin)
  const fetchMedia = async () => {
    try {
      const res = await fetch("/api/media");
      const data = await res.json();
      setMediaItems(data);
    } catch (err) {
      console.error("Failed to fetch media:", err);
    }
  };

  return (
    <main className="min-h-screen w-full relative text-white bg-black">
      <Navbar />

      {/* PAGE HEADER */}
      <div className="text-center py-16 px-4">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-wide"
        >
          MEDIA
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-gray-300 text-sm sm:text-base"
        >
          Photos & Videos from our performances and behind the scenes
        </motion.p>
      </div>

      {/* MEDIA GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 pb-16">
        {mediaItems.map((item) => (
          <motion.div
            key={item._id}
            whileHover={{ scale: 1.05 }}
            className="relative cursor-pointer overflow-hidden rounded-xl shadow-lg"
            onClick={() => setActiveItem(item)}
          >
            {item.type === "image" ? (
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-300"
              />
            ) : (
              <video
                src={item.src}
                className="w-full h-64 object-cover transition-transform duration-300"
                muted
                playsInline
              />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center text-center transition-opacity duration-300">
              <p className="text-white font-semibold px-2">{item.title}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* POPUP MODAL */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            onClick={() => setActiveItem(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative max-w-3xl w-full rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <button
                className="absolute top-3 right-3 text-white text-2xl font-bold z-50 hover:text-red-500 transition"
                onClick={() => setActiveItem(null)}
              >
                ×
              </button>

              {activeItem.type === "image" ? (
                <img src={activeItem.src} alt={activeItem.title} className="w-full object-cover rounded-xl" />
              ) : (
                <video src={activeItem.src} controls autoPlay className="w-full rounded-xl" />
              )}

              <div className="bg-black/90 p-4 text-center">
                <h2 className="text-xl font-bold mb-2">{activeItem.title}</h2>
                <p className="text-gray-300 text-sm">{activeItem.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}