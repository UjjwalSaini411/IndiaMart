"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useScroll } from "framer-motion";

interface ProjectSequenceScrollProps {
  folderPath: string;
  frameCount?: number;
}

export default function ProjectSequenceScroll({
  folderPath,
  frameCount = 192,
}: ProjectSequenceScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // GPU-decoded bitmaps — draw calls are practically free
  const bitmapsRef = useRef<(ImageBitmap | null)[]>([]);
  const loadedCountRef = useRef(0);

  // Smooth lerped frame position
  const currentFrameRef = useRef(0);       // lerped float
  const targetFrameRef = useRef(0);        // from scroll
  const lastDrawnIntRef = useRef(-1);
  const rafIdRef = useRef<number>(0);

  // Canvas intrinsic size cache
  const cwRef = useRef(0);
  const chRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "buffering" | "ready">("loading");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ── DRAW ─────────────────────────────────────────────────────────────────
  
  const drawIndex = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bm = bitmapsRef.current[index];
    if (!bm) return;

    const cw = cwRef.current;
    const ch = chRef.current;

    // Cover crop — fills canvas entirely, no letterboxing
    const cRatio = cw / ch;
    const iRatio = bm.width / bm.height;

    let sx = 0, sy = 0, sw = bm.width, sh = bm.height;

    if (cRatio > iRatio) {
      sh = bm.width / cRatio;
      sy = (bm.height - sh) / 2;
    } else {
      sw = bm.height * cRatio;
      sx = (bm.width - sw) / 2;
    }

    ctx.drawImage(bm, sx, sy, sw, sh, 0, 0, cw, ch);
  }, []);

  // ── CANVAS RESIZE ────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Set physical pixel dimensions (includes DPR)
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      // CSS size stays at logical pixels
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      // Store physical dimensions for drawImage — no ctx.scale needed
      cwRef.current = Math.round(w * dpr);
      chRef.current = Math.round(h * dpr);
      drawIndex(Math.round(currentFrameRef.current));
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawIndex]);

  // ── PRELOAD AS ImageBitmap ───────────────────────────────────────────────
  useEffect(() => {
    bitmapsRef.current = new Array(frameCount).fill(null);
    loadedCountRef.current = 0;
    setLoadProgress(0);
    setPhase("loading");

    let destroyed = false;

    const loadFrame = async (i: number) => {
      const num = (i + 1).toString().padStart(3, "0");
      const url = `${folderPath}/ezgif-frame-${num}.jpg`;

      try {
        const resp = await fetch(url);
        const blob = await resp.blob();
        if (destroyed) return;
        const bm = await createImageBitmap(blob);
        if (destroyed) { bm.close(); return; }
        bitmapsRef.current[i] = bm;
      } catch {
        // silently skip missing frames
      }

      loadedCountRef.current += 1;
      const pct = Math.floor((loadedCountRef.current / frameCount) * 100);

      if (!destroyed) {
        if (loadedCountRef.current % 3 === 0 || loadedCountRef.current === frameCount) {
          setLoadProgress(pct);
        }
        // Draw first available frame immediately
        if (loadedCountRef.current === 1 && bitmapsRef.current[0]) {
          drawIndex(0);
        }
        if (loadedCountRef.current >= Math.ceil(frameCount * 0.15)) {
          setPhase("ready");
        }
      }
    };

    // Load first 20 frames with high priority, then the rest concurrently
    const highPri = Array.from({ length: Math.min(20, frameCount) }, (_, i) =>
      loadFrame(i)
    );
    Promise.all(highPri).then(() => {
      if (destroyed) return;
      const rest = Array.from({ length: frameCount - Math.min(20, frameCount) }, (_, i) =>
        loadFrame(i + Math.min(20, frameCount))
      );
      Promise.all(rest);
    });

    return () => {
      destroyed = true;
      bitmapsRef.current.forEach((bm) => bm?.close());
    };
  }, [folderPath, frameCount, drawIndex]);

  // ── SMOOTH RAF LOOP ──────────────────────────────────────────────────────
  useEffect(() => {
    // Lerp speed: 1.0 = instant snap, lower = smoother glide
    // 0.12 means ~88% of the distance is closed every frame → silky smooth
    const LERP = 0.12;

    const loop = () => {
      const progress = scrollYProgress.get();
      const target = Math.min(frameCount - 1, Math.max(0, progress * (frameCount - 1)));
      targetFrameRef.current = target;

      // Lerp toward target
      currentFrameRef.current += (target - currentFrameRef.current) * LERP;

      const intFrame = Math.round(currentFrameRef.current);

      if (intFrame !== lastDrawnIntRef.current) {
        lastDrawnIntRef.current = intFrame;
        drawIndex(intFrame);
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafIdRef.current);
  }, [scrollYProgress, frameCount, drawIndex]);

  return (
    <div ref={containerRef} className="relative w-full bg-[#08080a] h-[500vh]">

      {/* Full-screen loading overlay */}
      {phase === "loading" && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08080a]">
          <div className="relative w-20 h-20 mb-10">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C9A45C] animate-spin" />
            <div className="absolute inset-[6px] rounded-full border border-[#C9A45C]/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#C9A45C]" />
            </div>
          </div>
          <p className="text-[#C9A45C] uppercase tracking-[0.35em] text-xs font-semibold mb-6">
            Preparing Experience
          </p>
          {/* Progress bar */}
          <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#C9A45C] to-[#f5d38c] rounded-full transition-all duration-100"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p className="text-white/30 text-xs mt-4 tabular-nums">{loadProgress}%</p>
        </div>
      )}

      {/* Sticky viewport — NO overflow-hidden here, it breaks position:sticky */}
      <div className="sticky top-0 w-full h-screen bg-[#08080a]">

        {/* Canvas — bare element, no wrapper transform layers */}
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", inset: 0, display: "block", willChange: "contents" }}
        />

        {/* Cinematic radial vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.75) 100%)",
          }}
        />

        {/* Bottom fade to merge with next section */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-48 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to top, #08080a 0%, transparent 100%)" }}
        />

        {/* Top fade */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, #08080a 0%, transparent 100%)" }}
        />

        {/* Subtle gold ambient glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[5] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 55%, rgba(201,164,92,0.04) 0%, transparent 70%)",
          }}
        />
      </div>
    </div>
  );
}
