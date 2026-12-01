"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SKILLS = [
  "Web Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Full-Stack & IT",
];

function SpiralHook() {
  return (
    <div className="relative w-3 h-5 flex flex-col items-center justify-center">
      <span
        aria-hidden="true"
        className="w-2 h-4 rounded-t-full border-t-[2px] border-x-[1.5px] border-neutral-500/80 dark:border-neutral-400/70"
      />
      <span
        aria-hidden="true"
        className="-mt-3.5 w-2.5 h-4.5 rounded-full border-[1.75px] border-neutral-300 dark:border-neutral-200 bg-gradient-to-b from-white/80 via-transparent to-neutral-500/70 dark:from-white/85 dark:via-transparent dark:to-neutral-500/80 shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
      />
    </div>
  );
}

export default function SkillNotebook() {
  const [index, setIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    let swapTimeout: ReturnType<typeof setTimeout>;
    let resetTimeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      setIsFlipping(true);

      swapTimeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % SKILLS.length);
      }, 480);

      resetTimeout = setTimeout(() => {
        setIsFlipping(false);
      }, 960);
    }, 3400);

    return () => {
      clearInterval(interval);
      clearTimeout(swapTimeout);
      clearTimeout(resetTimeout);
    };
  }, []);

  const currentSkill = SKILLS[index];
  const nextIndex = (index + 1) % SKILLS.length;
  const nextSkill = SKILLS[nextIndex];

  const formatNum = (n: number) => String(n + 1).padStart(2, "0");
  const totalFormatted = String(SKILLS.length).padStart(2, "0");

  return (
    <div
      className="relative mt-4 w-full max-w-[460px] select-none"
      style={{ perspective: "1600px" }}
    >
      {/* Subtle 3D Tilted Notepad Stage */}
      <div
        className="relative -rotate-[1.2deg]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Layered Paper Stack Underneath (3D Depth in Light & Dark Mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2.5 -bottom-2.5 h-full rounded-2xl bg-[#d4cec2] dark:bg-[#141210] border border-neutral-300/80 dark:border-white/10 shadow-md"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 -bottom-1 h-full rounded-2xl bg-[#e7e2d7] dark:bg-[#1b1816] border border-neutral-300/90 dark:border-white/10 shadow-sm"
        />

        {/* Underneath Page (Reveals Smoothly as Top Page Lifts & Flips Back) */}
        <div className="relative rounded-2xl bg-[#f2eee5] dark:bg-[#201d1a] text-neutral-900 dark:text-[#f5f3ef] border border-neutral-300 dark:border-white/15 shadow-[0_18px_36px_rgba(0,0,0,0.2)] dark:shadow-[0_22px_46px_rgba(0,0,0,0.72)] pt-7 pb-5 px-5 sm:px-7 min-h-[96px] sm:min-h-[108px] flex items-center justify-between gap-4 transition-colors duration-500 overflow-hidden">
          {/* Punched Holes on Base Page */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 inset-x-4 flex items-center justify-between"
          >
            {Array.from({ length: 12 }).map((_, holeIdx) => (
              <span
                key={holeIdx}
                className="w-2.5 h-2.5 rounded-full bg-[#c7c0b2] dark:bg-[#0e0c0a] border border-neutral-500/50 dark:border-white/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]"
              />
            ))}
          </div>

          <span className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">
            {nextSkill}
          </span>
          <span className="text-xs sm:text-sm font-mono font-medium opacity-55 shrink-0 mt-1">
            {formatNum(nextIndex)} / {totalFormatted}
          </span>
        </div>

        {/* Full Register Page That Lifts Up & Folds Backward Along Top Spiral */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{ perspective: "1500px" }}
        >
          <motion.div
            animate={
              isFlipping
                ? {
                    rotateX: [0, -82, -168, -24, 0],
                    y: [0, -24, -10, -4, 0],
                    opacity: [1, 0.96, 0.25, 0.95, 1],
                  }
                : {
                    rotateX: 0,
                    y: 0,
                    opacity: 1,
                  }
            }
            transition={{
              duration: 0.96,
              times: [0, 0.34, 0.54, 0.78, 1],
              ease: [0.25, 0.85, 0.35, 1],
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            className="w-full h-full min-h-[96px] sm:min-h-[108px] rounded-2xl bg-[#fbf9f5] dark:bg-[#2a2724] text-neutral-900 dark:text-[#f5f3ef] border border-neutral-300 dark:border-white/15 shadow-[0_22px_40px_rgba(0,0,0,0.24)] dark:shadow-[0_26px_52px_rgba(0,0,0,0.8)] pt-7 pb-5 px-5 sm:px-7 flex items-center justify-between gap-4 relative overflow-hidden"
          >
            {/* Realistic Page Fold Shadow & Light Sheen */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: isFlipping ? [0.12, 0.65, 0.4, 0.12] : 0.12,
              }}
              transition={{ duration: 0.96 }}
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-black/20 dark:from-black/60 via-white/10 to-transparent"
            />

            {/* Punched Holes on Flipping Page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 inset-x-4 flex items-center justify-between"
            >
              {Array.from({ length: 12 }).map((_, holeIdx) => (
                <span
                  key={holeIdx}
                  className="w-2.5 h-2.5 rounded-full bg-[#cfc8ba] dark:bg-[#110f0d] border border-neutral-500/50 dark:border-white/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.55)]"
                />
              ))}
            </div>

            <span className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-none mt-1">
              {currentSkill}
            </span>
            <span className="text-xs sm:text-sm font-mono font-medium opacity-55 shrink-0 mt-1">
              {formatNum(index)} / {totalFormatted}
            </span>
          </motion.div>
        </div>

        {/* Spiral Hooks Seated Inside Punch Holes Along Top Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0.5 inset-x-3.5 z-30 flex items-center justify-between"
        >
          {Array.from({ length: 12 }).map((_, hookIdx) => (
            <SpiralHook key={hookIdx} />
          ))}
        </div>
      </div>
    </div>
  );
}