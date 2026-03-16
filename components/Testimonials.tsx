"use client";

import { motion } from "framer-motion";
import { Testimonial } from "../data/project";

interface Props {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: Props) {
  return (
    <section id="testimonials" className="py-32 px-6 md:px-16 relative overflow-hidden">
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(201,164,92,0.04) 0%, transparent 60%)" }}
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
              Testimonials
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Our Investors Speak
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto">
            Don&apos;t just take our word for it — hear from those who have already invested in India WorldMart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="relative p-8 rounded-2xl overflow-hidden group"
              style={{
                background: "rgba(12,12,14,0.7)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {/* Quote mark */}
              <div
                className="text-6xl font-serif leading-none mb-4 opacity-30"
                style={{
                  background: "linear-gradient(135deg, #C9A45C, #a07b30)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                &ldquo;
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-8 italic">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "rgba(201,164,92,0.15)",
                    border: "1px solid rgba(201,164,92,0.3)",
                    color: "#C9A45C",
                  }}
                >
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.author}</div>
                  <div className="text-white/40 text-xs">{t.role}</div>
                </div>
              </div>

              {/* Top accent border */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/30 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
