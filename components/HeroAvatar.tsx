"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function HeroAvatar() {
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 3, rotateY: -9 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 3 - y * 10,
      rotateY: -9 + x * 12,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 3, rotateY: -9 });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "950px" }}
      className="relative w-full h-[350px] sm:h-[520px] flex items-start justify-center select-none group overflow-hidden"
    >
      {/* Subtle 3D Depth Glow */}
      <div
        className={`pointer-events-none absolute top-12 w-72 h-72 rounded-full bg-amber-300/20 dark:bg-amber-400/15 blur-3xl transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      <motion.img
        src="/images/hero-avatar.png"
        alt="Javeria 3D Corporate Avatar"
        animate={{
          rotateX: isHovered ? tilt.rotateX : 3,
          rotateY: isHovered ? tilt.rotateY : -9,
          scale: isHovered ? 1.04 : 1,
          y: isHovered ? -2 : 0,
          z: isHovered ? 24 : 10,
        }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 22,
          mass: 0.75,
        }}
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center top",
        }}
        className={`relative z-10 w-full h-full object-cover object-top transition-[filter] duration-500 ease-out drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)] ${
          isHovered
            ? "grayscale-0 contrast-105 brightness-100"
            : "grayscale contrast-110 brightness-95"
        }`}
      />
    </div>
  );
}