"use client";

import { motion } from "framer-motion";
import { ContactInfo } from "../data/project";

interface Props {
  contactInfo: ContactInfo;
}

export default function PricingCTA({ contactInfo }: Props) {
  return (
    <section className="py-24 px-6 md:px-16 relative overflow-hidden bg-[#050508] border-y border-white/5">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "linear-gradient(135deg, rgba(201,164,92,0.06) 0%, transparent 40%, rgba(201,164,92,0.04) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "url(/images/gallery/Inventorylimited.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)",
          WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)",
        }}
      />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
            style={{
              background: "rgba(201,164,92,0.1)",
              border: "1px solid rgba(201,164,92,0.25)",
            }}
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-[#C9A45C] animate-pulse" />
            <span className="text-[#C9A45C] text-sm font-semibold uppercase tracking-wider">
              Limited Inventory Available
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Pre-Launch Savings Up To
          </h2>
          <div
            className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter"
            style={{
              background: "linear-gradient(135deg, #f5d38c 0%, #C9A45C 50%, #a07b30 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ₹2.19 Crore
          </div>
          <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            India WorldMart presents a unique opportunity to invest in premium SCO plots.
            While the actual price list is not publicly disclosed, early investors gain access to
            exclusive deals and benefits.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("openEnquireModal"))}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(201,164,92,0.4)] hover:scale-105 active:scale-95"
            >
              Enquire Now
            </button>
            <a
              href={`tel:${contactInfo.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white/10 transition-colors duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call
            </a>
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:bg-white/10"
              style={{
                background: "rgba(37,211,102,0.12)",
                border: "1px solid rgba(37,211,102,0.3)",
                color: "#25d366",
              }}
            >
              WhatsApp
            </a>
            <a
              href={contactInfo.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white/5 transition-all duration-300"
              style={{ border: "1px solid rgba(255,255,255,0.15)", color: "white" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Brochure
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
