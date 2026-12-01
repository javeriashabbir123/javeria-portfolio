"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { SERVICES_DATA } from "@/lib/servicesData";
import BrandLogo from "@/components/BrandLogo";

declare global {
  interface Window {
    __openServiceDoor?: (slug: string) => void;
  }
}

function SiteFooterContent() {
  const router = useRouter();
  const pathname = usePathname();
  const [localTime, setLocalTime] = useState<string>("8:31pm");
  const [year, setYear] = useState<number>(2026);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    setYear(new Date().getFullYear());

    const updateTime = () => {
      const now = new Date();
      const formatted = now
        .toLocaleTimeString("en-US", {
          timeZone: "Asia/Karachi",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
        .replace(/\s+/g, "")
        .toLowerCase();
      setLocalTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHomeNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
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

  const handleServiceNav = (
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

    const onHome = window.location.pathname === "/";
    if (onHome && typeof window.__openServiceDoor === "function") {
      window.__openServiceDoor(slug);
    } else {
      router.push(`/services/${slug}`);
    }
  };

  const handleStoryNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      const el = document.getElementById("timeline");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <footer className="relative z-20 w-full bg-transparent text-neutral-900 dark:text-neutral-100 mt-16 pb-16 sm:pb-6 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6">
        <div className="border-t border-neutral-300/80 dark:border-white/10 pt-10 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-sm">
            <div className="md:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-4">
                WORK
              </p>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2.5">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={(e) => handleServiceNav(e, service.slug)}
                    className="text-neutral-800 dark:text-neutral-200 hover:opacity-70 transition w-fit"
                  >
                    {service.navLabel}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-4">
                NAVIGATE
              </p>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/"
                    onClick={handleHomeNav}
                    className="text-neutral-800 dark:text-neutral-200 hover:opacity-70 transition"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#timeline"
                    onClick={handleStoryNav}
                    className="text-neutral-800 dark:text-neutral-200 hover:opacity-70 transition"
                  >
                    My story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#contact"
                    className="text-neutral-800 dark:text-neutral-200 hover:opacity-70 transition"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-4">
                STATUS
              </p>
              <ul className="space-y-2.5 text-neutral-800 dark:text-neutral-200">
                <li>Available for work</li>
                <li>Remote-first, worldwide</li>
                <li>Local time {mounted ? localTime : "8:31pm"}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-300/60 dark:border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={handleHomeNav}
              aria-label="Home"
              className="inline-flex items-center shrink-0"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="text-center sm:text-left">
              © {mounted ? year : 2026} Javeria Shabbir. Designed and built by Javeria.
            </p>
          </div>

          <Link
            href="/#contact"
            className="underline underline-offset-4 hover:text-neutral-800 dark:hover:text-neutral-200 transition"
          >
            Privacy &amp; credits
          </Link>

          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-neutral-800 dark:hover:text-neutral-200 transition cursor-pointer sm:pr-12"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function SiteFooter() {
  return (
    <Suspense fallback={null}>
      <SiteFooterContent />
    </Suspense>
  );
}