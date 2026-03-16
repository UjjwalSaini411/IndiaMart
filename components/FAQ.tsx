"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQItem } from "../data/project";

interface Props {
  items: FAQItem[];
}

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-colors duration-300"
      style={{
        background: isOpen ? "rgba(201,164,92,0.05)" : "rgba(12,12,14,0.7)",
        border: `1px solid ${isOpen ? "rgba(201,164,92,0.2)" : "rgba(255,255,255,0.05)"}`,
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <span className={`font-semibold text-sm md:text-base pr-4 transition-colors duration-300 ${isOpen ? "text-[#C9A45C]" : "text-white group-hover:text-white/90"}`}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: isOpen ? "rgba(201,164,92,0.15)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${isOpen ? "rgba(201,164,92,0.3)" : "rgba(255,255,255,0.1)"}`,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOpen ? "#C9A45C" : "rgba(255,255,255,0.5)"}
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-white/55 text-sm leading-relaxed">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 px-6 md:px-16 bg-[#050508] border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto max-w-3xl relative z-10">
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
              FAQ
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-2xl mx-auto">
            Find answers to the most common questions about India WorldMart SCO plots.
          </p>
        </motion.div>

        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {items.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
