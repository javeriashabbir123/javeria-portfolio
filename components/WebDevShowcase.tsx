"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export interface WebModuleItem {
  number: string;
  slugLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  footerNote: string;
  previewImage?: string;
}

const WEB_MODULES: WebModuleItem[] = [
  {
    number: "01",
    slugLabel: "01 / web-development",
    kicker: "WEB DEVELOPMENT • MODULE",
    title: "Full-cycle website development with WordPress & Elementor",
    subtitle: "WORDPRESS, ELEMENTOR & RESPONSIVE WEBSITES",
    description:
      "Designed and implemented as part of Web Development with focus on clarity, usability, and smooth real-world execution across devices.",
    tags: ["Responsive UI", "Performance", "Clean Architecture"],
    footerNote: "Curated for Web Development portfolio showcase",
    previewImage: "/images/hero-avatar.png",
  },
  {
    number: "02",
    slugLabel: "02 / web-development",
    kicker: "WEB DEVELOPMENT • MODULE",
    title: "Custom layout structure & interactive sections",
    subtitle: "WORDPRESS, ELEMENTOR & RESPONSIVE WEBSITES",
    description:
      "Designed and implemented as part of Web Development with focus on clarity, usability, and smooth real-world execution across devices.",
    tags: ["Responsive UI", "Performance", "Clean Architecture"],
    footerNote: "Curated for Web Development portfolio showcase",
    previewImage: "/images/hero-avatar.png",
  },
  {
    number: "03",
    slugLabel: "03 / web-development",
    kicker: "WEB DEVELOPMENT • MODULE",
    title: "Responsive front-end builds with HTML, CSS & JavaScript",
    subtitle: "WORDPRESS, ELEMENTOR & RESPONSIVE WEBSITES",
    description:
      "Designed and implemented as part of Web Development with focus on clarity, usability, and smooth real-world execution across devices.",
    tags: ["Brand Identity", "Visual System", "Typography"],
    footerNote: "Curated for Web Development portfolio showcase",
    previewImage: "/images/hero-avatar.png",
  },
  {
    number: "04",
    slugLabel: "04 / web-development",
    kicker: "WEB SYSTEM • INTERNSHIP",
    title: "Smart School System — CodeIgniter Management & Courses",
    subtitle: "CODEIGNITER SCHOOL SYSTEM, COURSE SETUP & IT SUPPORT",
    description:
      "Worked during an internship on a CodeIgniter-based school management system, handling course creation and management, assisting with school staff training in Islamabad, and providing IT support.",
    tags: ["CodeIgniter", "Course Management", "IT & Staff Support"],
    footerNote: "Internship experience • School management & training",
    previewImage: "/images/smart-school.png",
  },
];

export default function WebDevShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {WEB_MODULES.map((mod, idx) => {
        const isPaused = hoveredIndex === idx;

        return (
          <article
            key={mod.number}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="rounded-3xl border border-white/10 bg-[#181715] text-white p-6 sm:p-10 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Window Frame with Real-Time Scrolling */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-[#12110f] p-4 sm:p-5 overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-3">
                    <span className="tracking-widest">•••</span>
                    <span>{mod.slugLabel}</span>
                  </div>

                  <div className="relative h-52 sm:h-60 rounded-xl border border-white/10 bg-[#181715] overflow-hidden p-4">
                    <motion.div
                      animate={isPaused ? undefined : { y: ["0%", "-38%", "0%"] }}
                      transition={
                        isPaused
                          ? { duration: 0.25 }
                          : {
                              duration: 10,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                      className="space-y-3"
                    >
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded bg-amber-500/20 text-amber-300">
                        WEB DEVELOPMENT
                      </span>
                      <h3 className="text-lg font-bold leading-snug text-white">
                        {mod.title}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-neutral-400 leading-relaxed">
                        {mod.subtitle}
                      </p>

                      {mod.previewImage && (
                        <div className="pt-2 rounded-lg overflow-hidden border border-white/10 bg-black/40">
                          <img
                            src={mod.previewImage}
                            alt={mod.title}
                            className="w-full h-32 object-cover object-top"
                          />
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Right Module Details (Exact Design Preserved) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#e5a93c] text-black font-bold text-xs">
                    {mod.number}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e5a93c]">
                    {mod.kicker}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-white">
                  {mod.title}
                </h2>

                <p className="text-xs uppercase tracking-[0.14em] text-neutral-400">
                  {mod.subtitle}
                </p>

                <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl">
                  {mod.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {mod.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-neutral-400 pt-1">
                  • {mod.footerNote}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}