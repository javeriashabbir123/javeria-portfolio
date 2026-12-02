"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export interface UiUxModuleItem {
  number: string;
  slugLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  footerNote: string;
  mediaType?: "video" | "image";
  mediaSrc?: string;
}

const UI_UX_MODULES: UiUxModuleItem[] = [
  {
    number: "01",
    slugLabel: "01 / ui-ux-design",
    badge: "FIGMA PROTOTYPE • LANDING PAGE",
    title: "KŌRA Living — Furniture Landing Page",
    subtitle: "Editorial Furniture & Finish Swatch Prototype",
    description:
      "Full-length desktop landing page concept for a solid-timber furniture brand—featuring warm editorial typography, room collections, interactive wood/fabric swatches, and consultation flows.",
    tags: ["Figma prototype", "Finish swatches", "Editorial UX"],
    footerNote: "Prototype walkthrough recorded in Figma",
    mediaType: "video",
    mediaSrc: "/videos/project-6.mp4",
  },
  {
    number: "02",
    slugLabel: "02 / ui-ux-design",
    badge: "FIGMA PROTOTYPE • CLOTHING E-COMMERCE",
    title: "VÉRA — 3D Apparel & Colorway Motion",
    subtitle: "Interactive 3D Style Switcher, Color & Cast Shadow Prototype",
    description:
      "Full clothing brand landing page with category filters, 3D tilting garment showcase, smooth fly-in style transitions, and live color/shadow shifts.",
    tags: ["3D style switch", "Live color & shadow", "Figma prototype"],
    footerNote: "Prototype walkthrough recorded in Figma",
    mediaType: "video",
    mediaSrc: "/videos/project-7.mp4",
  },
];

function MonitorMedia({
  item,
  isPausedByHover,
}: {
  item: UiUxModuleItem;
  isPausedByHover: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || item.mediaType !== "video") return;

    const shouldPlay = isInView && !isPausedByHover;
    if (shouldPlay) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, isPausedByHover, item.mediaType]);

  if (item.mediaType === "video" && item.mediaSrc) {
    return (
      <div
        ref={containerRef}
        className="relative w-full h-full bg-[#0d0d0c] flex items-center justify-center overflow-hidden"
      >
        <video
          ref={videoRef}
          src={item.mediaSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-fill transform-gpu"
        />
      </div>
    );
  }

  if (item.mediaType === "image" && item.mediaSrc) {
    return (
      <div
        ref={containerRef}
        className="relative w-full h-full bg-[#0d0d0c] flex items-center justify-center overflow-hidden"
      >
        <motion.img
          src={item.mediaSrc}
          alt={item.title}
          initial={{ y: "0%" }}
          animate={isPausedByHover ? undefined : { y: ["0%", "-38%", "0%"] }}
          transition={
            isPausedByHover
              ? { duration: 0.25 }
              : {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="w-full h-auto min-h-full object-contain object-top transform-gpu"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center text-xs text-neutral-400 p-4 text-center"
    >
      Add Figma prototype recording in `mediaSrc`
    </div>
  );
}

function PcMonitorFrame({
  children,
  tiltDirection = 1,
}: {
  children: React.ReactNode;
  tiltDirection?: number;
}) {
  return (
    <div
      style={{ perspective: 1000 }}
      className="w-full max-w-[430px] flex flex-col items-center select-none"
    >
      <motion.div
        whileHover={{
          rotateY: tiltDirection * 7,
          rotateX: 2.5,
          scale: 1.02,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="w-full flex flex-col items-center"
      >
        {/* Dark Bezel PC Monitor Display with Subtle Silver Rim */}
        <div className="w-full aspect-[16/10] rounded-2xl border-[6px] border-[#1c1b1a] ring-1 ring-white/20 bg-[#0d0d0c] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.55)]">
          {children}
        </div>

        {/* Metallic Silver Neck Stand */}
        <div className="w-20 sm:w-24 h-7 sm:h-8 bg-gradient-to-b from-[#7a7975] via-[#b8b7b2] to-[#6e6d69] shadow-inner" />

        {/* Metallic Silver Base */}
        <div className="w-32 sm:w-40 h-2.5 rounded-full bg-gradient-to-r from-[#6c6b67] via-[#d2d1cc] to-[#6c6b67] shadow-md" />
      </motion.div>
    </div>
  );
}

function StackedUiUxCard({
  mod,
  idx,
  total,
}: {
  mod: UiUxModuleItem;
  idx: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isEven = idx % 2 === 1;
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const targetScale = idx < total - 1 ? 1 - (total - 1 - idx) * 0.035 : 1;
  const scale = useTransform(
    scrollYProgress,
    [0.35, 0.85],
    [1, Math.max(0.9, targetScale)]
  );
  const brightnessY = useTransform(scrollYProgress, [0.35, 0.85], [0, -8]);

  const stickyTop = 76 + idx * 14;

  return (
    <div
      ref={cardRef}
      style={{
        top: `${stickyTop}px`,
        zIndex: idx + 1,
      }}
      className="sticky pt-2"
    >
      <motion.article
        style={{
          scale,
          y: brightnessY,
          transformOrigin: "top center",
        }}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        className="rounded-[28px] bg-gradient-to-b from-[#f7f5f0] to-[#eae5db] dark:from-[#262422] dark:to-[#181715] border border-black/12 dark:border-white/[0.09] p-6 sm:p-10 md:p-12 shadow-[0_-10px_28px_rgba(0,0,0,0.08),0_22px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_-12px_35px_rgba(0,0,0,0.55),0_26px_65px_rgba(0,0,0,0.78)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* LCD / 3D Tilting Monitor Frame */}
          <div
            className={`md:col-span-6 flex flex-col items-center justify-center ${
              isEven ? "md:order-2" : "md:order-1"
            }`}
          >
            <PcMonitorFrame tiltDirection={isEven ? -1 : 1}>
              <MonitorMedia item={mod} isPausedByHover={isPausedByHover} />
            </PcMonitorFrame>
          </div>

          {/* Editorial Details Column */}
          <div
            className={`md:col-span-6 space-y-4 ${
              isEven ? "md:order-1" : "md:order-2"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f8e1a2] via-[#d7b159] to-[#997322] text-neutral-950 font-extrabold text-sm flex items-center justify-center shadow border border-white/30">
                {mod.number}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                {mod.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-neutral-900 dark:text-white">
              {mod.title}
            </h2>

            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {mod.subtitle}
            </p>

            <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {mod.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {mod.tags.slice(0, 3).map((pill) => (
                <span
                  key={pill}
                  className="px-3.5 py-1 rounded-full text-xs font-medium bg-black/[0.05] dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-200 border border-black/10 dark:border-white/12"
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="pt-2 text-xs text-neutral-500 dark:text-neutral-400">
              • {mod.footerNote}
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function UiUxShowcase() {
  return (
    <div className="space-y-16 pb-16">
      {UI_UX_MODULES.map((mod, idx) => (
        <StackedUiUxCard
          key={mod.number}
          mod={mod}
          idx={idx}
          total={UI_UX_MODULES.length}
        />
      ))}
    </div>
  );
}