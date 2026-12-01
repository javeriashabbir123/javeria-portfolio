"use client";

import { useState } from "react";
import { motion } from "framer-motion";

function readInitialDark(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.remove("dark");
      return false;
    }
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      return true;
    }
    return document.documentElement.classList.contains("dark");
  } catch {
    return true;
  }
}

export default function ThemeCord() {
  const [isDark, setIsDark] = useState<boolean>(() => readInitialDark());
  const [pullOffset, setPullOffset] = useState(0);

  const handleToggle = () => {
    setPullOffset(26);
    setTimeout(() => setPullOffset(0), 220);

    const nextDark = !isDark;
    setIsDark(nextDark);

    try {
      if (nextDark) {
        window.localStorage.setItem("theme", "dark");
        document.documentElement.classList.add("dark");
      } else {
        window.localStorage.setItem("theme", "light");
        document.documentElement.classList.remove("dark");
      }
    } catch {}
  };

  return (
    <div className="fixed top-0 right-6 sm:right-10 z-50 select-none flex flex-col items-center">
      <motion.button
        type="button"
        onClick={handleToggle}
        title={isDark ? "Pull cord for Light mode" : "Pull cord for Dark mode"}
        aria-label="Toggle light or dark mode"
        animate={{ y: pullOffset }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className="group flex flex-col items-center cursor-pointer focus:outline-none"
      >
        <div
          className="w-[3px] h-28 sm:h-36 shadow-sm"
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, #d6cfc2 0px, #d6cfc2 5px, #8c8275 5px, #8c8275 10px)",
          }}
        />

        <div className="w-2.5 h-3 rounded-sm bg-gradient-to-b from-amber-200 via-amber-500 to-amber-800 shadow border border-black/30" />

        <div className="w-6 h-8 sm:w-7 sm:h-9 rounded-b-full rounded-t-md bg-gradient-to-b from-[#d99b66] via-[#b8733e] to-[#7c4620] shadow-[0_8px_16px_rgba(0,0,0,0.45)] border border-amber-200/30 flex items-center justify-center group-hover:brightness-110 transition">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-100/70" />
        </div>
      </motion.button>
    </div>
  );
}