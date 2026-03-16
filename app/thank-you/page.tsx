"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-[#08080a] flex items-center justify-center px-6 py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,164,92,0.08) 0%, transparent 60%)",
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-lg mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Success icon */}
        <motion.div
          className="w-24 h-24 mx-auto mb-8 rounded-full flex items-center justify-center"
          style={{
            background: "rgba(201,164,92,0.1)",
            border: "2px solid rgba(201,164,92,0.3)",
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A45C"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </motion.div>

        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-8 h-px bg-[#C9A45C]" />
          <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-xs font-semibold">
            Success
          </span>
          <div className="w-8 h-px bg-[#C9A45C]" />
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Thank You!
        </h1>
        <p className="text-lg text-white/60 leading-relaxed mb-10">
          Your enquiry has been submitted successfully. Our team will get back to
          you within 24 hours with exclusive offers and project details.
        </p>

        <Link
          href="/"
          className="inline-block px-8 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_40px_rgba(201,164,92,0.25)]"
        >
          Back to Home
        </Link>
      </motion.div>
    </main>
  );
}
