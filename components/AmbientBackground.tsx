"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AmbientBackground() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();

  const spotlightY = useTransform(scrollYProgress, [0, 1], ["10%", "78%"]);

  return (
    <div
      ref={targetRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#f6f5f2] via-[#ece8e0] to-[#e3ded4] dark:from-[#24211f] dark:via-[#191716] dark:to-[#121110] transition-colors duration-500"
    >
      {/* Soft Studio Gradient Spotlight */}
      <motion.div
        style={{ top: spotlightY }}
        className="w-[820px] h-[440px] -translate-x-1/2 -translate-y-1/2 left-1/2 absolute rounded-full blur-[160px] opacity-30 dark:opacity-35"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(228,224,216,0.24) 0%, rgba(120,116,110,0.08) 48%, transparent 74%)",
          }}
        />
      </motion.div>
    </div>
  );
}