"use client";

import { Suspense, use, useEffect, useRef, useState } from "react";
import { notFound } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SERVICES_DATA } from "@/lib/servicesData";
import AmbientBackground from "@/components/AmbientBackground";
import ThemeCord from "@/components/ThemeCord";
import BackToDoorsButton from "@/components/BackToDoorsButton";

interface StackCardProps {
  point: string;
  idx: number;
  total: number;
  serviceTitle: string;
  serviceNavLabel: string;
  serviceTagline: string;
  serviceSlug: string;
  tags: string[];
}

function StackedShowcaseCard({
  point,
  idx,
  total,
  serviceTitle,
  serviceNavLabel,
  serviceTagline,
  serviceSlug,
  tags,
}: StackCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isEven = idx % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // As the next card scrolls up over this one, this card subtly recesses into the stack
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
        className="rounded-[28px] bg-gradient-to-b from-[#f7f5f0] to-[#eae5db] dark:from-[#262422] dark:to-[#181715] border border-black/12 dark:border-white/[0.09] p-6 sm:p-10 md:p-12 shadow-[0_-10px_28px_rgba(0,0,0,0.08),0_22px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_-12px_35px_rgba(0,0,0,0.55),0_26px_65px_rgba(0,0,0,0.78)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Visual Showcase Frame */}
          <div
            className={`md:col-span-6 flex items-center justify-center ${
              isEven ? "md:order-2" : "md:order-1"
            }`}
          >
            <div className="w-full max-w-[340px] rounded-2xl bg-black/15 dark:bg-black/45 border border-black/10 dark:border-white/[0.07] p-5 sm:p-6">
              <div className="rounded-xl bg-[#f4f2ed] dark:bg-[#141312] border border-black/10 dark:border-white/10 overflow-hidden shadow-lg">
                <div className="h-6 px-3 bg-black/5 dark:bg-white/[0.03] border-b border-black/10 dark:border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-neutral-400/60" />
                    <span className="w-2 h-2 rounded-full bg-neutral-400/60" />
                    <span className="w-2 h-2 rounded-full bg-neutral-400/60" />
                  </div>
                  <span className="text-[10px] font-mono opacity-55">
                    0{idx + 1} / {serviceSlug}
                  </span>
                </div>

                <div className="p-4 sm:p-5 space-y-3">
                  <div className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                    {serviceNavLabel}
                  </div>
                  <p className="text-sm sm:text-base font-bold leading-snug text-neutral-900 dark:text-neutral-100">
                    {point}
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {serviceTagline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Details Column */}
          <div
            className={`md:col-span-6 space-y-4 ${
              isEven ? "md:order-1" : "md:order-2"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f8e1a2] via-[#d7b159] to-[#997322] text-neutral-950 font-extrabold text-sm flex items-center justify-center shadow border border-white/30">
                0{idx + 1}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                {serviceTitle} • MODULE
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-neutral-900 dark:text-white">
              {point}
            </h2>

            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {serviceTagline}
            </p>

            <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              Designed and implemented as part of{" "}
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {serviceTitle}
              </span>{" "}
              with focus on clarity, usability, and smooth real-world execution
              across devices.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-black/[0.05] dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-300 border border-black/10 dark:border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="pt-2 text-xs text-neutral-500 dark:text-neutral-400">
              • Curated for {serviceTitle} portfolio showcase
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ServiceShowcaseContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!service) {
    notFound();
  }

  const tagsByIndex = [
    ["Responsive UI", "Performance", "Clean Architecture"],
    ["UX Hierarchy", "Interactive Flow", "Design Polish"],
    ["Brand Identity", "Visual System", "Typography"],
    ["End-to-End", "Scalable", "Production Ready"],
  ];

  return (
    <div className="relative min-h-screen flex flex-col text-neutral-900 dark:text-[#ece9e4] transition-colors duration-500 overflow-x-clip">
      <AmbientBackground />

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 pb-28">
        <ThemeCord />

        {/* Stacked Cards Deck with Scroll Depth */}
        <div className="space-y-16 pb-16">
          {service.points.map((point, idx) => (
            <StackedShowcaseCard
              key={idx}
              point={point}
              idx={idx}
              total={service.points.length}
              serviceTitle={service.title}
              serviceNavLabel={service.navLabel}
              serviceTagline={service.tagline}
              serviceSlug={service.slug}
              tags={tagsByIndex[idx % tagsByIndex.length]}
            />
          ))}
        </div>

        {/* Bottom-Left Floating Back to Doors Pill */}
        <div className="fixed bottom-6 left-6 z-40">
          <BackToDoorsButton slug={service.slug} />
        </div>

        {/* Bottom-Right Floating Scroll-to-Top Circle Button */}
        {showScrollTop && (
          <button
            type="button"
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white dark:bg-[#2a2725] text-neutral-900 dark:text-white border border-black/15 dark:border-white/15 shadow-xl flex items-center justify-center hover:scale-105 transition cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </main>
    </div>
  );
}

export default function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm opacity-70">
          Loading service...
        </div>
      }
    >
      <ServiceShowcaseContent params={params} />
    </Suspense>
  );
}