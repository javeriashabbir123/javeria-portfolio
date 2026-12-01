"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SERVICES_DATA } from "@/lib/servicesData";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-3 z-40 w-full px-4 sm:px-6 transition-colors duration-300">
      <div className="max-w-5xl mx-auto rounded-full backdrop-blur-md bg-[#181715]/90 dark:bg-[#141311]/90 text-white border border-white/10 shadow-lg px-4 sm:px-6 h-14 flex items-center justify-between overflow-hidden">
        {/* Left: Avatar Inside Pill Bar */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Home"
          className="shrink-0 flex items-center justify-center h-full"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Center: Desktop Links */}
        <nav className="hidden md:flex items-center justify-center gap-6 text-sm font-medium text-neutral-200">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>

          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="hover:text-white transition whitespace-nowrap"
            >
              {service.navLabel}
            </Link>
          ))}

          <Link
            href="/#timeline"
            className="hover:text-white transition whitespace-nowrap"
          >
            My story
          </Link>

          <Link
            href="/#contact"
            className="hover:text-white transition whitespace-nowrap"
          >
            Contact
          </Link>
        </nav>

        {/* Right spacer on Desktop for true center alignment */}
        <div className="hidden md:block w-11 shrink-0" aria-hidden="true" />

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-full border border-white/15 text-neutral-100 hover:bg-white/10 transition cursor-pointer"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 rounded-3xl border border-white/10 bg-[#181715]/95 backdrop-blur-lg px-5 py-4 text-white shadow-xl">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-neutral-200">
            <Link
              href="/"
              onClick={closeMenu}
              className="py-1.5 hover:text-white transition"
            >
              Home
            </Link>

            <div className="border-t border-white/10 pt-2.5 flex flex-col space-y-2.5">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={closeMenu}
                  className="py-1 hover:text-white transition"
                >
                  {service.navLabel}
                </Link>
              ))}
            </div>

            <div className="border-t border-white/10 pt-2.5 flex flex-col space-y-2.5">
              <Link
                href="/#timeline"
                onClick={closeMenu}
                className="py-1 hover:text-white transition"
              >
                My story
              </Link>
              <Link
                href="/#contact"
                onClick={closeMenu}
                className="py-1 hover:text-white transition"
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