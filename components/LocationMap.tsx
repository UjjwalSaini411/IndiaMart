"use client";

import { motion } from "framer-motion";
import { LocationItem } from "../data/project";

interface Props {
  locations: LocationItem[];
}

export default function LocationMap({ locations }: Props) {
  return (
    <section id="location" className="py-32 px-6 md:px-16 bg-[#050508] border-y border-white/5 relative overflow-hidden">
      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,164,92,0.04) 0%, transparent 60%)" }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#C9A45C]" />
            <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-xs font-semibold">
              Strategic Location
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Connected to Everything
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto">
            India WorldMart is located on Dwarka Expressway, one of the most promising commercial corridors in North India — ensuring excellent footfall and accessibility.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              className="group relative p-6 rounded-xl text-center overflow-hidden cursor-default"
              style={{
                background: "rgba(12,12,14,0.7)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ scale: 1.03, borderColor: "rgba(201,164,92,0.25)" }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                style={{ background: "radial-gradient(circle at 50% 50%, rgba(201,164,92,0.08) 0%, transparent 70%)" }}
              />

              {/* Background Image if exists */}
              {loc.image && (
                <div className="absolute inset-0 z-0">
                  <img src={loc.image} alt={loc.landmark} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,12,14,1)] via-[rgba(12,12,14,0.8)] to-transparent" />
                </div>
              )}

              <div className="relative z-10">
                <div className="text-3xl mb-3">{loc.icon}</div>
                <div className="text-[#C9A45C] text-2xl font-bold mb-1 tracking-tight">
                  {loc.time}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{loc.landmark}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{loc.description}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#C9A45C]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
