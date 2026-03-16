"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import ProjectSequenceScroll from "../components/ProjectSequenceScroll";
import ProjectTextOverlays from "../components/ProjectTextOverlays";
import WhyChooseUs from "../components/WhyChooseUs";
import LocationMap from "../components/LocationMap";
import BusinessOpportunities from "../components/BusinessOpportunities";
import PricingCTA from "../components/PricingCTA";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import Gallery from "../components/Gallery";
import { project } from "../data/project";
import Image from "next/image";

export default function Home() {
  // Shared ref between the canvas engine and the text overlays
  const sequenceRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-[#08080a]" style={{ overflowX: 'clip' }}>

      {/* ── HERO SCROLLYTELLING ───────────────────────────────────────── */}
      <section className="relative w-full">
        <div ref={sequenceRef} className="relative w-full">
          <ProjectSequenceScroll folderPath={project.folderPath} frameCount={192} />
        </div>
        <ProjectTextOverlays project={project} containerRef={sequenceRef} />

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <span className="text-white/40 text-[10px] tracking-[0.25em] uppercase mb-3">
            Scroll to Explore
          </span>
          <div className="relative w-px h-14 bg-white/10 overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#C9A45C]"
              style={{ height: "40%" }}
              animate={{ y: [0, 56] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ── VISION / DETAILS ──────────────────────────────────────────── */}
      <section id="vision" className="py-32 px-6 md:px-16 relative overflow-hidden">
        <div
          className="absolute -right-1/4 top-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,164,92,0.06) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-[#C9A45C]" />
                <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-xs font-semibold">
                  Vision
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">
                {project.detailsSection.title}
              </h2>
              <p className="text-lg text-white/65 leading-relaxed">
                {project.detailsSection.description}
              </p>
            </motion.div>

            {/* Architectural accent panel */}
            <motion.div
              className="relative aspect-[4/3] rounded-xl overflow-hidden flex items-center justify-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: "rgba(12,12,14,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <Image src={"/images/gallery/connec.webp"} width={100} height={100} alt="India WorldMart Connectivity" style={{width:"100%" , height:"100%"}} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────────── */}
      <WhyChooseUs features={project.whyChooseUs} />

      {/* ── GALLERY ───────────────────────────────────────────────────── */}
      <Gallery />

      {/* ── STRATEGIC LOCATION MAP ────────────────────────────────────── */}
      <LocationMap locations={project.locationProximity} />

      {/* ── BUSINESS OPPORTUNITIES ────────────────────────────────────── */}
      <BusinessOpportunities opportunities={project.businessOpportunities} />

      {/* ── CONNECTIVITY SECTION ──────────────────────────────────────── */}
      <section id="overview" className="py-32 px-6 md:px-16 bg-[#050508] border-y border-white/5">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              {project.connectivitySection.title}
            </h2>
            <p className="text-lg text-white/65 leading-relaxed max-w-3xl mx-auto mb-16">
              {project.connectivitySection.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "⬧", title: "Prime Axis", body: "Direct access to Dwarka Expressway, NH-48, and SPR — ensuring high footfall and seamless logistics." },
              { icon: "⬦", title: "Metro Proximity", body: "Proposed metro station just 10 minutes away, unlocking a large daily commuter catchment for businesses." },
              { icon: "◈", title: "Landmark Visibility", body: "2 minutes from Global City, 15 minutes from IGI Airport — maximum brand exposure and accessibility." },
            ].map((card, i) => (
              <motion.div
                key={i}
                className="p-8 rounded-xl text-left relative overflow-hidden group"
                style={{ background: "rgba(12,12,14,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="text-[#C9A45C] text-3xl mb-6">{card.icon}</div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{card.body}</p>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#C9A45C]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INVESTMENT SECTION ─────────────────────────────────────────── */}
      <section id="investment" className="py-32 px-6 md:px-16 relative overflow-hidden bg-[#050508]">
        <div
          className="absolute inset-0 z-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "url(/images/gallery/InvestmentPlan.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage: "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)",
            WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)",
          }}
        />
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(201,164,92,0.05) 0%, transparent 70%)" }}
        />
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Highlights */}
            <motion.div
              className="order-2 lg:order-1 space-y-5"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {project.investmentSection.highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-5 p-5 rounded-xl"
                  style={{ background: "rgba(12,12,14,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.2 }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-[#C9A45C]"
                    style={{ background: "rgba(201,164,92,0.1)", border: "1px solid rgba(201,164,92,0.2)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="font-medium text-white/90">{h}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Copy */}
            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-[#C9A45C]" />
                <span className="text-[#C9A45C] uppercase tracking-[0.25em] text-xs font-semibold">
                  Opportunity
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">
                {project.investmentSection.title}
              </h2>
              <p className="text-lg text-white/65 leading-relaxed mb-10">
                {project.investmentSection.description}
              </p>
              <button
                onClick={() => window.dispatchEvent(new CustomEvent("openEnquireModal"))}
                className="inline-block px-8 py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white transition-colors duration-300 shadow-[0_0_40px_rgba(201,164,92,0.25)]"
              >
                Enquire Now
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PRICING CTA ───────────────────────────────────────────────── */}
      <PricingCTA contactInfo={project.contactInfo} />

      {/* ── TESTIMONIALS ──────────────────────────────────────────────── */}
      <Testimonials testimonials={project.testimonials} />

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <FAQ items={project.faq} />

      {/* ── CONTACT FORM ──────────────────────────────────────────────── */}
      <ContactForm contactInfo={project.contactInfo} />

      <Footer />
    </main>
  );
}
