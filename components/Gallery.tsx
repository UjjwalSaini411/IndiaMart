"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Gallery() {
  const images = Array.from({ length: 8 }, (_, i) => `/images/gallery/g${i + 1}.jpg`);

  return (
    <section id="gallery" className="py-32 px-6 md:px-16 bg-[#050508] relative overflow-hidden border-y border-white/5">
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A45C]" />
            <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-xs font-semibold">
              Project Gallery
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Visualise the Future
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto">
            A glimpse into the premium architecture and design of India WorldMart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, i) => (
            <motion.div
              key={i}
              className={`relative overflow-hidden rounded-xl border border-white/5 group ${
                i === 0 || i === 3 ? "md:col-span-2 md:row-span-2 aspect-[4/3]" : "aspect-square"
              }`}
              style={{ background: "rgba(12,12,14,0.7)" }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
              {/* Using standard img for static export compatibility since we don't know if output: export allows next/image */}
              <img
                src={src}
                alt={`Premium SCO Plots at India WorldMart Gurgaon - Gallery Image ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
