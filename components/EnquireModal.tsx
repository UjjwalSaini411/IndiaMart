"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLeadSquaredForm } from "../hooks/useLeadSquaredForm";
import { ClipLoader } from "react-spinners";

export default function EnquireModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { formData, loading, handleChange, handleSubmit } = useLeadSquaredForm({
    onSuccess: () => setIsOpen(false),
  });

  useEffect(() => {
    // Check if the user has visited before
    const hasVisited = localStorage.getItem("indiaWorldMartVisited");
    
    // Auto-open modal after a short delay for new visitors
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem("indiaWorldMartVisited", "true");
      }, 5000); // 5-second delay for better UX
      return () => clearTimeout(timer);
    }

    // Custom event listener for manual triggers
    const handleOpenModal = () => setIsOpen(true);
    window.addEventListener("openEnquireModal", handleOpenModal);
    
    return () => {
      window.removeEventListener("openEnquireModal", handleOpenModal);
    };
  }, []);

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C]/50 focus:bg-white/[0.03] transition-all duration-300";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg p-8 rounded-3xl shadow-2xl overflow-hidden border border-white/10"
            style={{
              background: "linear-gradient(135deg, rgba(15,15,18,0.95) 0%, rgba(8,8,10,0.98) 100%)",
              boxShadow: "0 25px 50px -12px rgba(201,164,92,0.15)",
            }}
          >
            {/* Background Accent */}
            <div
              className="absolute -top-32 -right-32 w-64 h-64 rounded-full pointer-events-none opacity-20"
              style={{ background: "radial-gradient(circle, #C9A45C 0%, transparent 70%)" }}
            />
            
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-px bg-[#C9A45C]" />
                <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-[10px] font-bold">
                  Exclusive Inquiry
                </span>
              </div>
              
              <h3 className="text-3xl font-bold mb-2 text-white tracking-tight">Enquire Now</h3>
              <p className="text-white/50 text-sm mb-8">Fill in your details to receive early-bird offers and project pricing.</p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass}
                    maxLength={10}
                    required
                  />
                  <textarea
                    name="message"
                    placeholder="Tell us about your requirement..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-white hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(201,164,92,0.3)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? <ClipLoader size={20} color="#000000" /> : "Request Call Back"}
                </button>
              </form>
              
              <div className="mt-6 flex items-center justify-center gap-4 text-[10px] text-white/30 uppercase tracking-widest">
                <span className="flex items-center gap-1">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Verified Listing
                </span>
                <span className="flex items-center gap-1">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  Instant Brochure
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
