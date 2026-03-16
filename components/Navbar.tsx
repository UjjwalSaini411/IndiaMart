"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { project } from "../data/project";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const links = [
    { label: "Overview", href: "#overview" },
    { label: "Vision", href: "#vision" },
    { label: "Why Us", href: "#why-us" },
    { label: "Location", href: "#location" },
    { label: "Opportunities", href: "#business" },
    { label: "Investment", href: "#investment" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Brand */}
          <div className="flex items-center gap-3 relative z-50">
            {/* Custom SVG Icon */}
            <div className="w-8 h-8 relative flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full text-accent"
              >
                <path
                  d="M12 2L2 22H22L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  className="opacity-50"
                />
                <path
                  d="M12 8L6 20H18L12 8Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 14L9 20H15L12 14Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-gradient-accent">
              India Worldmart
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden xl:flex items-center gap-5 text-[11px] uppercase tracking-[0.2em] text-white/70">
            {links.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-[#C9A45C] transition-colors">{link.label}</a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4 md:gap-6 relative z-50">
            {/* Flashing Phone Number */}

            <button 
              onClick={() => window.dispatchEvent(new CustomEvent("openEnquireModal"))}
              className="relative px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 hover:border-accent hover:text-accent transition-all duration-300 glow-effect uppercase tracking-wider hidden sm:block"
            >
              Enquire Now
            </button>
            

            <a 
              href={`tel:${project.contactInfo.phone.replace(/[^0-9+]/g, '')}`} 
              className="hidden lg:flex items-center gap-2 text-[#C9A45C] hover:text-white transition-colors animate-pulse glow-effect"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="font-bold tracking-widest text-sm">{project.contactInfo.phone}</span>
            </a>

            
            {/* Mobile Menu Icon */}
            <button
              className="xl:hidden text-white/70 hover:text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isMobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#08080a]/95 backdrop-blur-xl pt-24 px-6 pb-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 items-center text-center mt-10">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-lg uppercase tracking-widest text-white/80 hover:text-[#C9A45C] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  window.dispatchEvent(new CustomEvent("openEnquireModal"));
                }}
                className="mt-6 px-10 py-4 w-full max-w-xs rounded-full bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm transition-all duration-300 shadow-[0_0_30px_rgba(201,164,92,0.2)]"
              >
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
