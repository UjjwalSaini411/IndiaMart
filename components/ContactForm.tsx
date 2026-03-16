"use client";

import { motion } from "framer-motion";
import { ContactInfo } from "../data/project";
import { useLeadSquaredForm } from "../hooks/useLeadSquaredForm";
import { ClipLoader } from "react-spinners";

interface Props {
  contactInfo: ContactInfo;
}

export default function ContactForm({ contactInfo }: Props) {
  const { formData, loading, handleChange, handleSubmit } = useLeadSquaredForm();

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#C9A45C]/50 focus:bg-white/[0.03] transition-all duration-300";

  return (
    <section id="contact" className="py-32 px-6 md:px-16 relative overflow-hidden bg-[#050508]">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "url(/images/gallery/Enquiryform.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "radial-gradient(circle at 50% 100%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 100%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
        }}
      />
      {/* Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(201,164,92,0.06) 0%, transparent 60%)" }}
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
              Get In Touch
            </span>
            <div className="w-8 h-px bg-[#C9A45C]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Let&apos;s Start a Conversation
          </h2>
          <p className="text-lg text-white/65 leading-relaxed max-w-2xl mx-auto">
            Reach out to us for a free consultation. Let&apos;s come together and bring ideas into momentum!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info Cards */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Address */}
            <div
              className="p-6 rounded-xl"
              style={{ background: "rgba(12,12,14,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <div className="text-[#C9A45C] text-lg mb-2">📍</div>
              <h4 className="text-white font-semibold text-sm mb-1">Address</h4>
              <p className="text-white/50 text-sm leading-relaxed">{contactInfo.address}</p>
            </div>

            {/* Phone */}
            <a
              href={`tel:${contactInfo.phone}`}
              className="block p-6 rounded-xl group transition-colors duration-300 hover:border-[#C9A45C]/20"
              style={{ background: "rgba(12,12,14,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <div className="text-[#C9A45C] text-lg mb-2">📞</div>
              <h4 className="text-white font-semibold text-sm mb-1">Phone</h4>
              <p className="text-white/50 text-sm group-hover:text-[#C9A45C] transition-colors">{contactInfo.phone}</p>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="block p-6 rounded-xl group transition-colors duration-300 hover:border-[#C9A45C]/20"
              style={{ background: "rgba(12,12,14,0.7)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <div className="text-[#C9A45C] text-lg mb-2">✉️</div>
              <h4 className="text-white font-semibold text-sm mb-1">Email</h4>
              <p className="text-white/50 text-sm group-hover:text-[#C9A45C] transition-colors">{contactInfo.email}</p>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-xl group transition-colors duration-300"
              style={{ background: "rgba(37,211,102,0.06)", border: "1px solid rgba(37,211,102,0.15)" }}
            >
              <div className="text-lg mb-2">💬</div>
              <h4 className="font-semibold text-sm mb-1" style={{ color: "#25d366" }}>WhatsApp</h4>
              <p className="text-white/50 text-sm group-hover:text-[#25d366] transition-colors">{contactInfo.whatsapp}</p>
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-8 md:p-10 rounded-2xl"
            style={{
              background: "rgba(12,12,14,0.7)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-xl font-bold mb-6">Enquire Now</h3>
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              </div>
              <textarea
                name="message"
                placeholder="Your Message (optional)"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className={`${inputClass} resize-none`}
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#C9A45C] text-black font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-white transition-colors duration-300 shadow-[0_0_40px_rgba(201,164,92,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? <ClipLoader size={20} color="#000000" /> : "Submit"}
              </button>
            </div>
            <p className="text-white/30 text-xs mt-4 text-center">
              Your details are secure and will only be used to respond to your enquiry.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
