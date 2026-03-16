"use client";

import { RefObject } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { ProjectData } from "../data/project";

interface OverlayProps {
  project: ProjectData;
  containerRef: RefObject<HTMLDivElement>;
}

interface SectionProps {
  children: React.ReactNode;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
}

function Section({ children, opacity, y }: SectionProps) {
  return (
    <motion.div
      className="fixed inset-0 flex pointer-events-none z-20"
      style={{ opacity, y }}
    >
      {children}
    </motion.div>
  );
}

export default function ProjectTextOverlays({ project, containerRef }: OverlayProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* ── Section timing ───────────────────────────────────────────── */

  // Section 1: 0 → 22%
  const s1Op = useTransform(scrollYProgress, [0.00, 0.06, 0.16, 0.22], [0, 1, 1, 0]);
  const s1Y  = useTransform(scrollYProgress, [0.00, 0.06, 0.16, 0.22], [40, 0, 0, -40]);

  // Section 2: 25 → 50%
  const s2Op = useTransform(scrollYProgress, [0.25, 0.31, 0.44, 0.50], [0, 1, 1, 0]);
  const s2Y  = useTransform(scrollYProgress, [0.25, 0.31, 0.44, 0.50], [40, 0, 0, -40]);

  // Section 3: 53 → 77%
  const s3Op = useTransform(scrollYProgress, [0.53, 0.59, 0.71, 0.77], [0, 1, 1, 0]);
  const s3Y  = useTransform(scrollYProgress, [0.53, 0.59, 0.71, 0.77], [40, 0, 0, -40]);

  // Section 4: 79 → 100%
  const s4Op = useTransform(scrollYProgress, [0.79, 0.85, 0.96, 1.00], [0, 1, 1, 0]);
  const s4Y  = useTransform(scrollYProgress, [0.79, 0.85, 0.96, 1.00], [40, 0, 0, -30]);

  const glassCard: React.CSSProperties = {
    background: "rgba(8,8,10,0.55)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.07)",
  };

  return (
    <>
      {/* Section 1 — center */}
      <Section opacity={s1Op} y={s1Y}>
        <div className="w-full flex items-center justify-center px-6 pt-20">
          <div className="max-w-3xl w-full text-center px-8 py-12 rounded-2xl" style={glassCard}>
            <span className="block text-[#C9A45C] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
              The Vision
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-none mb-5">
              {project.section1.title}
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed">
              {project.section1.subtitle}
            </p>
          </div>
        </div>
      </Section>

      {/* Section 2 — left */}
      <Section opacity={s2Op} y={s2Y}>
        <div className="w-full flex items-center px-8 md:px-24 pt-20">
          <div className="max-w-lg py-6 pl-8" style={{ borderLeft: "2px solid rgba(201,164,92,0.45)" }}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-snug mb-5">
              {project.section2.title}
            </h2>
            <p className="text-lg text-white/65 font-light leading-relaxed">
              {project.section2.subtitle}
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — right */}
      <Section opacity={s3Op} y={s3Y}>
        <div className="w-full flex items-center justify-end px-8 md:px-24 pt-20">
          <div className="max-w-lg py-6 pr-8 text-right" style={{ borderRight: "2px solid rgba(201,164,92,0.45)" }}>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-snug mb-5">
              {project.section3.title}
            </h2>
            <p className="text-lg text-white/65 font-light leading-relaxed">
              {project.section3.subtitle}
            </p>
          </div>
        </div>
      </Section>

      {/* Section 4 — center with stats */}
      <Section opacity={s4Op} y={s4Y}>
        <div className="w-full flex flex-col items-center justify-center px-6 pt-20">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white text-center mb-12">
            {project.section4.title}
          </h2>
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-3xl w-full">
            {project.stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-xl px-4 py-6 md:px-6 md:py-8 text-center"
                style={{
                  background: "rgba(8,8,10,0.60)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(201,164,92,0.14)",
                }}
              >
                <div className="text-[#C9A45C]/70 uppercase tracking-widest text-[10px] md:text-xs mb-2 font-medium">
                  {stat.label}
                </div>
                <div className="text-base md:text-xl font-light text-white">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
