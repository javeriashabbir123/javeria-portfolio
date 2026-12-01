"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface ArchDoor {
  slug: string;
  plateLine1: string;
  plateLine2: string;
  serviceTitle: string;
  doorBg: string;
  ribColor: string;
  frameColor: string;
}

const ARCH_DOORS: ArchDoor[] = [
  {
    slug: "web-development",
    plateLine1: "WEB",
    plateLine2: "DEVELOPER",
    serviceTitle: "Web Developer (WordPress & Elementor)",
    doorBg: "#223b5e",
    ribColor: "rgba(255,255,255,0.06)",
    frameColor: "#3a3632",
  },
  {
    slug: "ui-ux-design",
    plateLine1: "UI/UX",
    plateLine2: "DESIGNER",
    serviceTitle: "UI/UX Designer",
    doorBg: "#6a836b",
    ribColor: "rgba(255,255,255,0.08)",
    frameColor: "#3a3632",
  },
  {
    slug: "graphic-design",
    plateLine1: "GRAPHIC",
    plateLine2: "DESIGNER",
    serviceTitle: "Graphic Designer",
    doorBg: "#9e5325",
    ribColor: "rgba(255,255,255,0.07)",
    frameColor: "#3a3632",
  },
  {
    slug: "fullstack-it",
    plateLine1: "FULL STACK",
    plateLine2: "& IT",
    serviceTitle: "Full Stack & IT",
    doorBg: "#47293e",
    ribColor: "rgba(255,255,255,0.06)",
    frameColor: "#3a3632",
  },
];

export default function MagicDoors() {
  const router = useRouter();
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [enteringSlug, setEnteringSlug] = useState<string | null>(null);
  const [closingSlug, setClosingSlug] = useState<string | null>(null);
  const [lightOnSlug, setLightOnSlug] = useState<string | null>(null);

  const openDoorAndNavigate = useCallback(
    (rawSlug: string | null | undefined) => {
      if (!rawSlug) return;
      const clean = rawSlug.replace(/^#/, "").trim();
      const matched = ARCH_DOORS.find((d) => d.slug === clean);
      if (!matched) return;

      setClosingSlug(null);
      setLightOnSlug(matched.slug);
      setEnteringSlug(matched.slug);

      try {
        window.sessionStorage.setItem("activeServiceDoor", matched.slug);
        window.sessionStorage.setItem("selectedService", matched.slug);
        window.sessionStorage.removeItem("closingServiceSlug");
        window.sessionStorage.removeItem("returningFromService");
      } catch {}

      window.setTimeout(() => {
        router.push(`/services/${matched.slug}`);
      }, 420);
    },
    [router]
  );

  useEffect(() => {
    window.__openServiceDoor = (slug: string) => {
      openDoorAndNavigate(slug);
    };
    return () => {
      delete window.__openServiceDoor;
    };
  }, [openDoorAndNavigate]);

  useEffect(() => {
    try {
      const closingTarget =
        window.sessionStorage.getItem("closingServiceSlug") ||
        window.sessionStorage.getItem("returningFromService");

      if (closingTarget && ARCH_DOORS.some((d) => d.slug === closingTarget)) {
        window.sessionStorage.removeItem("closingServiceSlug");
        window.sessionStorage.removeItem("returningFromService");
        window.sessionStorage.removeItem("enteringServiceSlug");

        setEnteringSlug(null);
        setLightOnSlug(closingTarget);
        setClosingSlug(closingTarget);

        const el =
          document.getElementById("work") || document.getElementById("works");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        const lightOffTimer = window.setTimeout(() => {
          setLightOnSlug((prev) => (prev === closingTarget ? null : prev));
        }, 420);

        const resetCloseTimer = window.setTimeout(() => {
          setClosingSlug((prev) => (prev === closingTarget ? null : prev));
        }, 720);

        return () => {
          window.clearTimeout(lightOffTimer);
          window.clearTimeout(resetCloseTimer);
        };
      }
    } catch {}
  }, []);

  return (
    <section
      id="works"
      className="w-full mt-20 sm:mt-24 pt-8 pb-16 relative"
    >
      <div id="work" className="sr-only" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-center text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-neutral-900 dark:text-[#ece9e4] mb-12">
          Magic happens behind the doors
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 items-end">
          {ARCH_DOORS.map((door) => {
            const isHovered = hoveredSlug === door.slug;
            const isEntering = enteringSlug === door.slug;
            const isClosing = closingSlug === door.slug;
            const isLightOn = lightOnSlug === door.slug || isEntering;
            const isHandleTilted = isHovered || isEntering;

            return (
              <div
                key={door.slug}
                onMouseEnter={() => setHoveredSlug(door.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="group relative w-full max-w-[235px] mx-auto select-none"
                style={{ perspective: "1100px" }}
              >
                <div className="relative w-full aspect-[3/4.65]">
                  {/* Outer Arched Door Frame */}
                  <div
                    style={{ backgroundColor: door.frameColor }}
                    className="w-full h-full rounded-t-[130px] p-2.5 sm:p-3 shadow-[0_22px_45px_rgba(0,0,0,0.45)] border border-white/10"
                  >
                    {/* Inner Recessed Arch Wall + Interior Light */}
                    <div className="w-full h-full rounded-t-[120px] p-1.5 bg-[#12100e] border border-black/40 relative overflow-hidden">
                      <div
                        className={`pointer-events-none absolute inset-0 rounded-t-[112px] bg-gradient-to-t from-amber-300/45 via-amber-100/20 to-transparent transition-opacity duration-300 ${
                          isLightOn ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* Swinging Fluted Door Leaf */}
                      <motion.button
                        type="button"
                        onClick={() => openDoorAndNavigate(door.slug)}
                        initial={false}
                        animate={
                          isEntering
                            ? { rotateY: -68, scale: 1.03 }
                            : isClosing
                            ? { rotateY: [-68, 0], scale: 1 }
                            : { rotateY: 0, scale: 1 }
                        }
                        transition={
                          isEntering
                            ? { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
                            : isClosing
                            ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                            : { type: "spring", stiffness: 320, damping: 24 }
                        }
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: door.doorBg,
                          backgroundImage: `repeating-linear-gradient(90deg, ${door.ribColor} 0px, ${door.ribColor} 2px, transparent 2px, transparent 7px)`,
                        }}
                        aria-label={`Enter ${door.serviceTitle}`}
                        className="relative w-full h-full rounded-t-[112px] border border-white/10 shadow-inner flex flex-col items-center justify-center overflow-hidden cursor-pointer focus:outline-none"
                      >
                        <div className="pointer-events-none absolute inset-0 rounded-t-[112px] bg-gradient-to-b from-white/10 via-transparent to-black/30" />

                        {/* Brass Nameplate */}
                        <div className="relative z-10 w-[72%] max-w-[148px] py-2 px-2.5 rounded-[3px] bg-gradient-to-b from-[#e8c678] via-[#cfa14a] to-[#9b6e23] border border-[#f5dfa2]/60 shadow-[0_6px_14px_rgba(0,0,0,0.45)] text-center -mt-6">
                          <span className="w-1 h-1 rounded-full bg-[#5c3d0c]/70 absolute top-1 left-1" />
                          <span className="w-1 h-1 rounded-full bg-[#5c3d0c]/70 absolute top-1 right-1" />
                          <span className="w-1 h-1 rounded-full bg-[#5c3d0c]/70 absolute bottom-1 left-1" />
                          <span className="w-1 h-1 rounded-full bg-[#5c3d0c]/70 absolute bottom-1 right-1" />

                          <div className="font-mono text-[9px] sm:text-[10px] font-extrabold tracking-[0.14em] leading-tight text-[#2b1b05]">
                            {door.plateLine1}
                          </div>
                          <div className="font-mono text-[9px] sm:text-[10px] font-extrabold tracking-[0.14em] leading-tight text-[#2b1b05]">
                            {door.plateLine2}
                          </div>
                        </div>

                        {/* Brass Handle + "Click to enter" pill + Keyhole */}
                        <div className="relative z-10 w-full mt-10 sm:mt-12 pr-4 sm:pr-5 flex flex-col items-end">
                          <div className="relative flex items-center justify-end">
                            <AnimatePresence>
                              {isHandleTilted && (
                                <motion.span
                                  initial={{ opacity: 0, x: 6, scale: 0.95 }}
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  exit={{ opacity: 0, x: 6, scale: 0.95 }}
                                  transition={{ duration: 0.16 }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openDoorAndNavigate(door.slug);
                                  }}
                                  className="mr-2 px-2.5 py-1 rounded-full bg-[#f4f1ea] text-[#181615] font-mono text-[10px] font-bold tracking-tight shadow-md whitespace-nowrap cursor-pointer"
                                >
                                  {isEntering ? "Entering..." : "Click to enter"}
                                </motion.span>
                              )}
                            </AnimatePresence>

                            {/* Tilting Lever Handle */}
                            <motion.div
                              animate={{ rotate: isHandleTilted ? -26 : 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 22,
                              }}
                              style={{ transformOrigin: "88% 50%" }}
                              className="flex items-center"
                            >
                              <span className="w-8 sm:w-10 h-2.5 sm:h-3 rounded-l-full bg-gradient-to-b from-[#ebd088] via-[#c99b42] to-[#8d6118] shadow-[0_4px_8px_rgba(0,0,0,0.45)] border border-[#f6e3ac]/50" />
                              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-b from-[#e2be6b] to-[#8b5f16] border border-[#f5dfa2]/40 -ml-1 shadow" />
                            </motion.div>
                          </div>

                          {/* Keyhole Escutcheon */}
                          <div className="mt-2 mr-1 w-2.5 sm:w-3 h-4 sm:h-5 rounded-full bg-gradient-to-b from-[#dfb863] to-[#885c14] border border-[#f5dfa2]/40 flex flex-col items-center justify-center shadow">
                            <span className="w-1 h-1 rounded-full bg-[#241604]" />
                            <span className="w-0.5 h-1.5 bg-[#241604] -mt-0.5" />
                          </div>
                        </div>
                      </motion.button>
                    </div>
                  </div>

                  {/* Bottom Baseboard / Threshold */}
                  <div className="w-[106%] -ml-[3%] h-2.5 bg-neutral-900/70 dark:bg-black/60 rounded-b-sm mt-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}