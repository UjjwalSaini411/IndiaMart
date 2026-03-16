"use client";

import { motion } from "framer-motion";

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Props {
  features: Feature[];
}

export default function WhyChooseUs({ features }: Props) {
  return (
    <section id="why-us" className="py-32 px-6 md:px-16 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "url(/images/gallery/whyinvest.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(circle at 70% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
          WebkitMaskImage: "radial-gradient(circle at 70% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      <div
        className="absolute top-0 right-0 w-[50vw] h-[50vw] rounded-full pointer-events-none cursor-default"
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
              Why Choose Us
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            More Than Just a Plot
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto">
            India WorldMart is more than just a commercial project — it&apos;s a curated business ecosystem
            designed for ambitious enterprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="group relative p-8 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(12,12,14,0.7)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ borderColor: "rgba(201,164,92,0.2)" }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-500"
                style={{
                  background: "rgba(201,164,92,0.08)",
                  border: "1px solid rgba(201,164,92,0.15)",
                }}
              >
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>

              {/* Decorative dot */}
              <div className="absolute top-6 right-6 w-1.5 h-1.5 rounded-full bg-[#C9A45C]/30 group-hover:bg-[#C9A45C] transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
