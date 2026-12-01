"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { SERVICES_DATA } from "@/lib/servicesData";

declare global {
  interface Window {
    __openServiceDoor?: (slug: string) => void;
  }
}

function NavbarInner() {
  const pathname = usePathname();
  const router = useRouter();
  const [dateTimeText, setDateTimeText] = useState("8:34pm • 30 November, 2026");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeStr = now
        .toLocaleTimeString("en-US", {
          timeZone: "Asia/Karachi",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
        .toLowerCase()
        .replace(" ", "");

      const dateStr = now.toLocaleDateString("en-GB", {
        timeZone: "Asia/Karachi",
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      setDateTimeText(`${timeStr} • ${dateStr}`);
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname?.startsWith("/services/")) {
      e.preventDefault();
      const slug = pathname.replace("/services/", "").split("/")[0];
      try {
        if (slug) {
          sessionStorage.setItem("closingServiceSlug", slug);
          sessionStorage.setItem("returningFromService", slug);
        }
      } catch {}
      router.push("/");
    }
  };

  const handleServiceClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    e.preventDefault();
    try {
      sessionStorage.setItem("enteringServiceSlug", slug);
      sessionStorage.setItem("activeServiceDoor", slug);
      sessionStorage.setItem("selectedService", slug);
      sessionStorage.removeItem("closingServiceSlug");
      sessionStorage.removeItem("returningFromService");
    } catch {}

    if (pathname === "/" && typeof window.__openServiceDoor === "function") {
      window.__openServiceDoor(slug);
    } else {
      router.push(`/services/${slug}`);
    }
  };

  const handleStoryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      const el = document.getElementById("timeline");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#f6f5f2]/75 dark:bg-[#1c1a19]/75 border-b border-neutral-300/60 dark:border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_6px_28px_rgba(0,0,0,0.45)] transition-colors duration-500">
      <nav className="flex flex-wrap justify-between items-center max-w-6xl mx-auto px-6 py-3.5 text-xs sm:text-sm gap-4">
        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          <Link
            href="/"
            onClick={handleHomeClick}
            className={`transition pb-0.5 ${
              pathname === "/"
                ? "font-semibold border-b-2 border-neutral-900 dark:border-white opacity-100"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            Home
          </Link>

          {SERVICES_DATA.map((service) => {
            const servicePath = `/services/${service.slug}`;
            const isActive = pathname === servicePath;
            return (
              <Link
                key={service.slug}
                href={servicePath}
                onClick={(e) => handleServiceClick(e, service.slug)}
                className={`transition pb-0.5 ${
                  isActive
                    ? "font-semibold border-b-2 border-neutral-900 dark:border-white opacity-100"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                {service.navLabel}
              </Link>
            );
          })}

          <Link
            href="/#timeline"
            onClick={handleStoryClick}
            className="opacity-70 hover:opacity-100 transition pb-0.5"
          >
            My story
          </Link>
          <Link
            href="/#contact"
            className="opacity-70 hover:opacity-100 transition pb-0.5"
          >
            Contact
          </Link>
        </div>

        <div className="mr-12 hidden md:flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/50 dark:bg-white/5 backdrop-blur-md border border-neutral-300/80 dark:border-white/15 text-xs opacity-90">
          <span className="opacity-65">Local time</span>
          <span className="font-medium">{dateTimeText}</span>
        </div>
      </nav>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 w-full h-14 backdrop-blur-xl bg-[#f6f5f2]/75 dark:bg-[#1c1a19]/75 border-b border-neutral-300/60 dark:border-white/10" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}