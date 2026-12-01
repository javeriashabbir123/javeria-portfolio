"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function BrandLogo({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const [peeking, setPeeking] = useState(false);

  const frameClass =
    size === "lg"
      ? "w-12 h-12 sm:w-14 sm:h-14"
      : size === "sm"
      ? "w-9 h-9"
      : "w-10 h-10 sm:w-11 sm:h-11";

  return (
    <span
      onMouseEnter={() => setPeeking(true)}
      onMouseLeave={() => setPeeking(false)}
      onClick={() => setPeeking((prev) => !prev)}
      className={`relative inline-flex items-center justify-center ${frameClass} rounded-xl overflow-hidden select-none cursor-pointer`}
    >
      <motion.img
        src="/images/hero-avatar.png"
        alt="Javeria avatar"
        animate={{
          y: peeking ? "42%" : ["0%", "-2%", "0%"],
        }}
        transition={
          peeking
            ? { type: "spring", stiffness: 280, damping: 24 }
            : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
        }
        className="w-full h-full object-cover object-top"
      />
    </span>
  );
}