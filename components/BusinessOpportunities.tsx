"use client";

import { motion } from "framer-motion";
import { BusinessType } from "../data/project";

interface Props {
  opportunities: BusinessType[];
}

export default function BusinessOpportunities({ opportunities }: Props) {
  return (
    <section id="business" className="py-32 px-6 md:px-16 relative overflow-hidden">
      <div
        className="absolute -left-1/4 top-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,164,92,0.05) 0%, transparent 70%)" }}
      />
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "url(/images/gallery/Businessopportunity.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)",
        }}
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
              Opportunities
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Built for Every Business
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto">
            These SCO plots in Gurgaon are well-suited for a wide range of commercial uses,
            designed for ambitious enterprises that demand prime visibility and accessibility.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((biz, i) => (
            <motion.div
              key={i}
              className="group relative p-8 rounded-2xl overflow-hidden cursor-default"
              style={{
                background: "rgba(12,12,14,0.7)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              {/* Hover gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ background: "linear-gradient(180deg, rgba(201,164,92,0.08) 0%, transparent 60%)" }}
              />

              <div className="relative z-10">
                <div className="text-5xl mb-5">{biz.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{biz.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{biz.description}</p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none">
                <div className="absolute top-3 right-3 w-6 h-px bg-[#C9A45C]/30 group-hover:bg-[#C9A45C]/60 transition-colors" />
                <div className="absolute top-3 right-3 w-px h-6 bg-[#C9A45C]/30 group-hover:bg-[#C9A45C]/60 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
