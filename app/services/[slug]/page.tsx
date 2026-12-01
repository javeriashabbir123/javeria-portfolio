"use client";

import { Suspense, use, useEffect, useRef, useState } from "react";
import { notFound } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SERVICES_DATA } from "@/lib/servicesData";
import AmbientBackground from "@/components/AmbientBackground";
import ThemeCord from "@/components/ThemeCord";
import BackToDoorsButton from "@/components/BackToDoorsButton";

interface ProjectMedia {
  type: "image" | "video";
  src: string;
}

type MonitorSceneType = "seo" | "backup" | "maintenance";

interface CustomProjectOverride {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  pills: string[];
  mediaNote: string;
  media?: ProjectMedia;
  scene?: MonitorSceneType;
}

interface StackCardProps {
  point: string;
  idx: number;
  total: number;
  serviceTitle: string;
  serviceNavLabel: string;
  serviceTagline: string;
  serviceSlug: string;
  tags: string[];
  override?: CustomProjectOverride;
}

function AnimatedServiceScene({ scene }: { scene?: MonitorSceneType }) {
  if (scene === "seo") {
    return (
      <div className="p-4 space-y-3 text-left">
        <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/90">
          <span>SEO & STRUCTURE OVERVIEW</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
            Structured
          </span>
        </div>

        <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 space-y-1.5">
          <p className="text-[10px] text-neutral-400 truncate">
            https://portfolio.dev/services/web-development
          </p>
          <p className="text-xs font-bold text-sky-300 truncate">
            Clean Headings, Metadata & Semantic Pages
          </p>
          <p className="text-[10px] text-neutral-300 leading-snug">
            Organized page hierarchy, clear navigation routes, and responsive
            layouts built for search clarity.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
            <p className="text-[9px] text-neutral-400">Projects</p>
            <p className="text-xs font-bold text-amber-300">3 Built</p>
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
            <p className="text-[9px] text-neutral-400">Stack</p>
            <p className="text-xs font-bold text-amber-300">WP + Next</p>
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
            <p className="text-[9px] text-neutral-400">Layouts</p>
            <p className="text-xs font-bold text-emerald-300">Responsive</p>
          </div>
        </div>
      </div>
    );
  }

  if (scene === "backup") {
    return (
      <div className="p-4 space-y-2.5 text-left">
        <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/90">
          <span>BACKUP & UPDATE WORKFLOW</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">
            Protected
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-white/[0.05] border border-white/10 px-3 py-2 text-[11px]">
            <span className="text-neutral-200 font-medium">
              Site Files & Database Backup
            </span>
            <span className="text-[10px] text-emerald-300">Pre-Update</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.05] border border-white/10 px-3 py-2 text-[11px]">
            <span className="text-neutral-200 font-medium">
              Theme, Plugin & UI Updates
            </span>
            <span className="text-[10px] text-amber-300">Tested</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white/[0.05] border border-white/10 px-3 py-2 text-[11px]">
            <span className="text-neutral-200 font-medium">
              Restore & Rollback Readiness
            </span>
            <span className="text-[10px] text-sky-300">Available</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-3 text-left">
      <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/90">
        <span>MAINTENANCE & UI ANALYTICS</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
          Continuous
        </span>
      </div>

      <div className="space-y-2.5 rounded-xl bg-white/[0.04] border border-white/10 p-3">
        <div>
          <div className="flex justify-between text-[10px] text-neutral-300 mb-1">
            <span>Responsive UI & Layout Polish</span>
            <span>Desktop + Mobile</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[92%] rounded-full bg-amber-400" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] text-neutral-300 mb-1">
            <span>Bug Fixes & Section Updates</span>
            <span>Active Care</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[88%] rounded-full bg-emerald-400" />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] text-neutral-300 mb-1">
            <span>WordPress & Frontend Builds</span>
            <span>3 Projects</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[90%] rounded-full bg-sky-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PcScreenMedia({
  media,
  altText,
  isPaused,
  scene,
}: {
  media?: ProjectMedia;
  altText: string;
  isPaused: boolean;
  scene?: MonitorSceneType;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || media?.type !== "video") return;
    if (isPaused) {
      vid.pause();
    } else {
      vid.play().catch(() => {});
    }
  }, [isPaused, media?.type]);

  if (media?.type === "video") {
    return (
      <div className="relative w-full h-full bg-[#0d0d0c] flex items-center justify-center overflow-hidden">
        <motion.div
          animate={
            isPaused
              ? undefined
              : {
                  scale: [1, 1.03, 1],
                  y: ["0%", "-3%", "0%"],
                }
          }
          transition={
            isPaused
              ? { duration: 0.25 }
              : {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="w-full h-full flex items-center justify-center"
        >
          <video
            ref={videoRef}
            src={media.src}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-contain"
          />
        </motion.div>
      </div>
    );
  }

  if (media?.type === "image") {
    return (
      <div className="relative w-full h-full bg-[#0d0d0c] flex items-center justify-center overflow-hidden">
        <motion.img
          src={media.src}
          alt={altText}
          initial={{ y: "0%" }}
          animate={isPaused ? undefined : { y: ["0%", "-22%", "0%"] }}
          transition={
            isPaused
              ? { duration: 0.25 }
              : {
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="w-full h-auto min-h-full object-contain object-top"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#121110] overflow-hidden flex items-center">
      <motion.div
        animate={isPaused ? undefined : { y: ["0%", "-14%", "0%"] }}
        transition={
          isPaused
            ? { duration: 0.25 }
            : {
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="w-full"
      >
        <AnimatedServiceScene scene={scene} />
      </motion.div>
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

function StackedShowcaseCard({
  point,
  idx,
  total,
  serviceTitle,
  serviceNavLabel,
  serviceTagline,
  serviceSlug,
  tags,
  override,
}: StackCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isEven = idx % 2 === 1;
  const isWebDev = serviceSlug === "web-development";

  const [isPaused, setIsPaused] = useState(false);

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

  const displayTitle = override?.title ?? point;
  const displaySubtitle = override?.subtitle ?? serviceTagline;
  const displayDescription =
    override?.description ??
    `Designed and implemented as part of ${serviceTitle} with focus on clarity, usability, and smooth real-world execution across devices.`;
  const displayPills = override?.pills ?? tags;
  const displayNote =
    override?.mediaNote ?? `Curated for ${serviceTitle} portfolio showcase`;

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
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="rounded-[28px] bg-gradient-to-b from-[#f7f5f0] to-[#eae5db] dark:from-[#262422] dark:to-[#181715] border border-black/12 dark:border-white/[0.09] p-6 sm:p-10 md:p-12 shadow-[0_-10px_28px_rgba(0,0,0,0.08),0_22px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_-12px_35px_rgba(0,0,0,0.55),0_26px_65px_rgba(0,0,0,0.78)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Visual Showcase Frame */}
          <div
            className={`md:col-span-6 flex flex-col items-center justify-center ${
              isEven ? "md:order-2" : "md:order-1"
            }`}
          >
            {isWebDev ? (
              <PcMonitorFrame tiltDirection={isEven ? -1 : 1}>
                <PcScreenMedia
                  media={override?.media}
                  altText={displayTitle}
                  isPaused={isPaused}
                  scene={override?.scene}
                />
              </PcMonitorFrame>
            ) : (
              /* Existing Frame for All Other Services */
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
            )}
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
                {override?.badge ?? `${serviceTitle} • MODULE`}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-neutral-900 dark:text-white">
              {displayTitle}
            </h2>

            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {displaySubtitle}
            </p>

            <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {displayDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {displayPills.slice(0, 3).map((pill) => (
                <span
                  key={pill}
                  className="px-3.5 py-1 rounded-full text-xs font-medium bg-black/[0.05] dark:bg-white/[0.06] text-neutral-700 dark:text-neutral-200 border border-black/10 dark:border-white/12"
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="pt-2 text-xs text-neutral-500 dark:text-neutral-400">
              • {displayNote}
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

  const webOverrides: Record<number, CustomProjectOverride> = {
    0: {
      badge: "WEBSITE BUILD",
      title: "Skills Share Hub",
      subtitle: "WordPress & Elementor Website",
      description:
        "Built in WordPress with Elementor—featuring structured sections, responsive layouts, and clean user flow for sharing and exploring skills.",
      pills: ["WordPress", "Elementor", "Responsive layout"],
      mediaNote: "Screen recording of the build",
      media: { type: "video", src: "/videos/project-1.mp4" },
    },
    1: {
      badge: "WEBSITE BUILD",
      title: "MST Service",
      subtitle: "WordPress Service Website",
      description:
        "Built in WordPress with clear service sections, FAQ layout, and responsive design across desktop and mobile screens.",
      pills: ["WordPress", "Service pages", "Responsive layout"],
      mediaNote: "Screen recording of the build",
      media: { type: "video", src: "/videos/project-2.mp4" },
    },
    2: {
      badge: "WEB APP • DASHBOARD",
      title: "SpendWise",
      subtitle: "Personal Finance SaaS Dashboard",
      description:
        "Interactive finance dashboard with expense & income tracking, transaction filters, analytics charts, currency converter, and light/dark UI.",
      pills: ["Finance dashboard", "Interactive UI", "Light & dark mode"],
      mediaNote: "Screen recording of the build",
      media: { type: "video", src: "/videos/project-3.mp4" },
    },
    3: {
      badge: "WEB SYSTEM • INTERNSHIP",
      title: "Smart School System",
      subtitle: "CodeIgniter School Management & Courses",
      description:
        "Worked during an internship on a CodeIgniter-based school management system, handling course creation and management, assisting with school staff training in Islamabad, and providing IT support.",
      pills: ["CodeIgniter", "Course setup", "IT & staff support"],
      mediaNote: "Screen recording of the system",
      media: { type: "video", src: "/videos/project-4.mp4" },
    },
    4: {
      badge: "WEB SERVICE",
      title: "On-Page & Technical SEO",
      subtitle: "Search Visibility & Site Structure",
      description:
        "Clean heading hierarchy, semantic markup, clear page structure, and organized routes to support search discoverability.",
      pills: ["Page structure", "Clean URLs", "SEO basics"],
      mediaNote: "Web optimization overview",
      scene: "seo",
    },
    5: {
      badge: "WEB SERVICE",
      title: "Backups & Update Safety",
      subtitle: "Reliable Recovery & Safe Rollouts",
      description:
        "Regular site backups, pre-update safety checks, and restore readiness so updates stay safe and reversible.",
      pills: ["Site backups", "Safe updates", "Recovery ready"],
      mediaNote: "Backup & update workflow",
      scene: "backup",
    },
    6: {
      badge: "WEB SERVICE",
      title: "Ongoing Website Maintenance",
      subtitle: "Fixes, Polish & Continuous Support",
      description:
        "Post-launch UI fixes, responsive layout refinements, and ongoing updates as websites grow.",
      pills: ["Bug fixes", "UI polish", "Ongoing support"],
      mediaNote: "Maintenance & UI care overview",
      scene: "maintenance",
    },
  };

  const isWebDev = slug === "web-development";
  const webItems = Object.entries(webOverrides)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([key, ov]) => ({
      idx: Number(key),
      point: ov.title,
      override: ov,
    }));

  const cardsToRender = isWebDev
    ? webItems
    : service.points.map((point, idx) => ({
        idx,
        point,
        override: undefined as CustomProjectOverride | undefined,
      }));

  return (
    <div className="relative min-h-screen flex flex-col text-neutral-900 dark:text-[#ece9e4] transition-colors duration-500 overflow-x-clip">
      <AmbientBackground />

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 pb-28">
        <ThemeCord />

        {/* Stacked Cards Deck with Scroll Depth */}
        <div className="space-y-16 pb-16">
          {cardsToRender.map(({ point, idx, override }) => (
            <StackedShowcaseCard
              key={idx}
              point={point}
              idx={idx}
              total={cardsToRender.length}
              serviceTitle={service.title}
              serviceNavLabel={service.navLabel}
              serviceTagline={service.tagline}
              serviceSlug={service.slug}
              tags={tagsByIndex[idx % tagsByIndex.length]}
              override={override}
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