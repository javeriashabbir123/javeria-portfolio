"use client";
import { ArrowRight } from "lucide-react";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto mt-24 mb-16 rounded-[28px] bg-[#181715] text-[#f5f3ef] border border-neutral-800/90 shadow-2xl px-7 sm:px-14 py-12 sm:py-14"
    >
      <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400 mb-5">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>AVAILABLE FOR NEW WORK</span>
      </div>

      <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white">
        Need something built?
      </h2>
      <p className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-neutral-500 mt-1">
        Let&apos;s make it happen.
      </p>

      <p className="mt-6 max-w-md text-sm sm:text-base text-neutral-400 leading-relaxed">
        I&apos;m available for freelance work: websites, interfaces, visual
        creatives and full-stack builds. Tell me what you need and I&apos;ll
        get back to you within a day.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="mailto:javeriashabbir07@gmail.com?subject=Freelance%20Project%20Inquiry"
          className="inline-flex items-center gap-3 rounded-full bg-white text-neutral-950 pl-5 pr-2 py-2 text-sm font-semibold hover:bg-neutral-200 transition"
        >
          <span>Hire me</span>
          <span className="w-7 h-7 rounded-full bg-neutral-950 text-white flex items-center justify-center">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </a>

        <a
          href="#doors"
          className="inline-flex items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-200 px-5 py-2.5 text-sm font-medium hover:border-neutral-500 transition"
        >
          See my work
        </a>
      </div>
    </section>
  );
}