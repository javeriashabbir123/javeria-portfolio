"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface TimelineEntry {
  yearLabel: string;
  displayYear: string;
  role: string;
  org: string;
  points: string[];
}

const TIMELINE_DATA: TimelineEntry[] = [
  {
    yearLabel: "APR 2026 – PRESENT",
    displayYear: "2026",
    role: "WordPress Developer",
    org: "Skills Share Hub",
    points: [
      "Full-cycle website development using WordPress and Elementor.",
      "Customizing themes and creating responsive layouts to boost engagement.",
      "Maintaining site functionality, content updates, and troubleshooting.",
    ],
  },
  {
    yearLabel: "OCT 2025 – MAR 2026",
    displayYear: "2025",
    role: "Graphic Designer & WordPress Developer",
    org: "M&T Services",
    points: [
      "Designing and producing social media graphics with strong brand consistency.",
      "Managing the company website via WordPress with design refinements and UX focus.",
    ],
  },
  {
    yearLabel: "2024 – 2025",
    displayYear: "2025",
    role: "Final Year Project: Madina Pharmacy",
    org: "AI-Powered Online Pharmacy",
    points: [
      "Built using React.js, Node.js, Express.js, and MongoDB.",
      "Includes product browsing, cart, order handling, cash-on-delivery, and an AI health chatbot.",
    ],
  },
  {
    yearLabel: "JUL 2024 – DEC 2024",
    displayYear: "2024",
    role: "Intern IT Support & Software Deployment",
    org: "Mohammad Afsab (Director of IT at Government)",
    points: [
      "Worked on developing and implementing a Campus Management System.",
      "Deployed the system across multiple schools, trained staff, and resolved technical issues.",
    ],
  },
  {
    yearLabel: "AUG 2021 – JULY 2025",
    displayYear: "2025",
    role: "BS Information Technology",
    org: "International Islamic University Islamabad",
    points: [
      "Four years of IT: where it all started, with programming and databases in class and visual design on the side.",
      "Graduated in July 2025, with IT support, design, and full-stack projects already under way.",
    ],
  },
];

export default function TimeStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftSlotRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxDotY, setMaxDotY] = useState(480);
  const [isDark, setIsDark] = useState(true);

  const [lockMode, setLockMode] = useState<"normal" | "fixed">("normal");
  const [fixedBox, setFixedBox] = useState({ left: 0, width: 440, top: 104 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  // Light mode warm editorial bg shifts smoothly on scroll (matching reference light images)
  const lightBgColor = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    ["#f6f3ee", "#f3e7e6", "#eef1f6", "#f7efe4"]
  );

  // Stopwatch dial: scroll down -> anticlockwise (-deg), scroll up -> clockwise (0deg)
  const outerDialRotate = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const midDialRotate = useTransform(scrollYProgress, [0, 1], [0, -165]);
  const innerDialRotate = useTransform(scrollYProgress, [0, 1], [0, -95]);

  const rawDotY = useTransform(scrollYProgress, [0, 1], [6, maxDotY]);
  const smoothDotY = useSpring(rawDotY, { stiffness: 220, damping: 26 });

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncAll = () => {
      const sectionEl = sectionRef.current;
      const slotEl = leftSlotRef.current;
      const trackEl = trackRef.current;

      if (trackEl) {
        setMaxDotY(Math.max(80, trackEl.clientHeight - 20));
      }

      const focusLine = window.innerHeight * 0.45;
      let current = 0;
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focusLine) {
          current = idx;
        }
      });
      setActiveIndex(current);

      if (sectionEl && slotEl && window.innerWidth >= 1024) {
        const secRect = sectionEl.getBoundingClientRect();
        const slotRect = slotEl.getBoundingClientRect();
        const topPin = 104;
        const cardEstimatedHeight = 420;

        const isInsideActiveScrollWindow =
          secRect.top <= topPin && secRect.bottom >= topPin + cardEstimatedHeight;

        if (isInsideActiveScrollWindow) {
          setLockMode("fixed");
          setFixedBox({
            left: slotRect.left,
            width: slotRect.width,
            top: topPin,
          });
        } else {
          setLockMode("normal");
        }
      } else {
        setLockMode("normal");
      }
    };

    syncAll();
    window.addEventListener("scroll", syncAll, { passive: true });
    window.addEventListener("resize", syncAll);

    return () => {
      window.removeEventListener("scroll", syncAll);
      window.removeEventListener("resize", syncAll);
    };
  }, []);

  const activeItem = TIMELINE_DATA[activeIndex] || TIMELINE_DATA[0];
  const progressPercent = ((activeIndex + 1) / TIMELINE_DATA.length) * 100;

  const leftContent = (
    <div className="relative py-8 sm:py-10 px-1 sm:px-2">
      {/* Large Stopwatch Outer Ring + Ticks */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: outerDialRotate }}
        className="pointer-events-none hidden sm:block absolute -left-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] lg:w-[460px] lg:h-[460px] rounded-full border border-neutral-900/10 dark:border-[#ece9e4]/[0.08]"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const deg = i * 15;
          const isMajor = i % 3 === 0;
          return (
            <span
              key={deg}
              style={{ transform: `rotate(${deg}deg)` }}
              className="absolute inset-0 flex justify-center"
            >
              <span
                className={`w-[1px] bg-neutral-900/25 dark:bg-[#ece9e4]/20 mt-1 ${
                  isMajor ? "h-3.5" : "h-1.5"
                }`}
              />
            </span>
          );
        })}
      </motion.div>

      {/* Large Stopwatch Mid Dashed Ring */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: midDialRotate }}
        className="pointer-events-none hidden sm:block absolute -left-5 top-1/2 -translate-y-1/2 w-[310px] h-[310px] lg:w-[380px] lg:h-[380px] rounded-full border border-dashed border-neutral-900/10 dark:border-[#ece9e4]/[0.07]"
      />

      {/* Large Stopwatch Inner Ring */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: innerDialRotate }}
        className="pointer-events-none hidden sm:block absolute left-6 top-1/2 -translate-y-1/2 w-[235px] h-[235px] lg:w-[290px] lg:h-[290px] rounded-full border border-neutral-900/10 dark:border-[#ece9e4]/[0.06]"
      />

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-[0.06em] text-neutral-600 dark:text-[#a8a29e] mb-2">
          • My story
        </p>

        <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-neutral-900 dark:text-[#ece9e4]">
          Let&apos;s go back in time.
        </h2>

        <div className="mt-3 text-6xl sm:text-8xl md:text-[7.5rem] lg:text-[10.5rem] font-black tracking-[-0.05em] leading-[0.88] text-neutral-900 dark:text-[#ece9e4]">
          {activeItem.displayYear}
        </div>

        <p className="mt-4 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold text-neutral-600 dark:text-[#a8a29e]">
          {activeItem.yearLabel}
        </p>

        <div className="mt-5 flex items-center gap-3 max-w-[235px]">
          <span className="font-mono text-xs sm:text-sm font-bold text-neutral-800 dark:text-[#ece9e4] shrink-0">
            🕒 0{activeIndex + 1} / 0{TIMELINE_DATA.length}
          </span>
          <div className="flex-1 h-[2px] bg-neutral-900/15 dark:bg-[#ece9e4]/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-neutral-900 dark:bg-[#ece9e4] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <motion.section
      id="timeline"
      ref={sectionRef}
      style={{
        backgroundColor: isDark ? "transparent" : lightBgColor,
      }}
      className="w-full mt-20 sm:mt-24 pt-12 pb-20 relative rounded-none sm:rounded-[32px] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Locked/Fixed Section */}
          <div ref={leftSlotRef} className="lg:col-span-5 lg:min-h-[420px]">
            {lockMode === "fixed" ? (
              <div
                style={{
                  position: "fixed",
                  top: `${fixedBox.top}px`,
                  left: `${fixedBox.left}px`,
                  width: `${fixedBox.width}px`,
                  zIndex: 20,
                }}
              >
                {leftContent}
              </div>
            ) : (
              leftContent
            )}
          </div>

          {/* Right Scrolling Entries + Green Circle moving down vertical rail */}
          <div
            ref={trackRef}
            className="lg:col-span-7 relative pl-8 sm:pl-10 pb-8"
          >
            <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[1px] bg-neutral-900/15 dark:bg-[#ece9e4]/15" />

            <motion.span
              style={{ y: smoothDotY }}
              className="absolute left-[5.5px] sm:left-[9.5px] top-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-emerald-100 dark:border-emerald-950 shadow-[0_0_14px_rgba(52,211,153,0.95)] z-10 pointer-events-none"
            />

            <div className="space-y-12 sm:space-y-16">
              {TIMELINE_DATA.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={item.role}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className={`relative transition-opacity duration-300 ${
                      isCurrent ? "opacity-100" : "opacity-65"
                    }`}
                  >
                    <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-neutral-600 dark:text-[#a8a29e]">
                      {item.yearLabel}
                    </p>

                    <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-[-0.02em] mt-1 text-neutral-900 dark:text-[#ece9e4]">
                      {item.role}
                    </h3>

                    <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-[#a8a29e] mt-0.5 mb-3">
                      {item.org}
                    </p>

                    <ul className="space-y-1.5 text-sm sm:text-[0.95rem] font-medium text-neutral-800 dark:text-[#d6d3ce]">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <span className="text-neutral-500 dark:text-[#a8a29e] mt-1 shrink-0">
                            -
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}