"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SERVICES_DATA } from "@/lib/servicesData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/75 dark:bg-[#12110f]/75 border-b border-neutral-200/70 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-800 dark:text-neutral-200">
          <Link href="/" className="hover:opacity-70 transition">
            Home
          </Link>

          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="hover:opacity-70 transition whitespace-nowrap"
            >
              {service.navLabel}
            </Link>
          ))}

          <Link
            href="/#timeline"
            className="hover:opacity-70 transition whitespace-nowrap"
          >
            My story
          </Link>

          <Link
            href="/#contact"
            className="hover:opacity-70 transition whitespace-nowrap"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Brand + Hamburger Button */}
        <div className="flex md:hidden items-center justify-between w-full">
          <Link
            href="/"
            onClick={closeMenu}
            className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
          >
            Javeria.
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="p-2 rounded-lg border border-neutral-300/80 dark:border-white/15 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-white/10 transition cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-neutral-200/80 dark:border-white/10 bg-white/95 dark:bg-[#151412]/95 backdrop-blur-lg px-5 py-4">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-neutral-800 dark:text-neutral-200">
            <Link
              href="/"
              onClick={closeMenu}
              className="py-1.5 hover:opacity-70 transition"
            >
              Home
            </Link>

            <div className="border-t border-neutral-200/70 dark:border-white/10 pt-2.5 flex flex-col space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={closeMenu}
                  className="py-1 hover:opacity-70 transition"
                >
                  {service.navLabel}
                </Link>
              ))}
            </div>

            <div className="border-t border-neutral-200/70 dark:border-white/10 pt-2.5 flex flex-col space-y-2.5">
              <Link
                href="/#timeline"
                onClick={closeMenu}
                className="py-1 hover:opacity-70 transition"
              >
                My story
              </Link>
              <Link
                href="/#contact"
                onClick={closeMenu}
                className="py-1 hover:opacity-70 transition"
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}