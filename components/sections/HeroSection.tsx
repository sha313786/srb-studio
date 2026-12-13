"use client";

import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import { Sparkles, ArrowRight, Play, CheckCircle2 } from "lucide-react";

export function HeroSection() {
  const { isDark } = useTheme();

  return (
    <section className="relative z-10 px-4 sm:px-6 pt-16 pb-20 text-center lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* Badge */}
        <div
          className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold backdrop-blur-md shadow-xs ${
            isDark
              ? "border-amber-400/30 bg-amber-950/40 text-amber-300"
              : "border-amber-300 bg-amber-50 text-amber-800"
          }`}
        >
          <Sparkles size={14} className="text-amber-400" />
          <span>Software Development & Digital Solutions</span>
        </div>

        <h1
          className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.12] ${
            isDark ? "text-white" : "text-slate-950"
          }`}
        >
          Engineering Premium <br />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
            Digital Experiences
          </span>
        </h1>

        <p
          className={`mx-auto mt-6 max-w-3xl text-sm sm:text-lg font-normal leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          High-performance custom websites, web applications, and enterprise software built for scale, security, and exceptional user experience.
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-7 py-3.5 text-sm font-black text-slate-950 shadow-xl shadow-amber-400/20 hover:brightness-110 active:scale-95 transition"
          >
            <span>Start a Project</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition shadow-xs ${
              isDark
                ? "border-slate-800 bg-slate-900/90 text-white hover:border-slate-700 hover:bg-slate-800"
                : "border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50"
            }`}
          >
            <Play size={14} className="text-amber-400 fill-amber-400" />
            <span>Explore Portfolio</span>
          </Link>
        </div>

        {/* Highlights */}
        <div
          className={`mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold ${
            isDark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <span>Custom Architecture</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <span>Zero Unnecessary Bloat</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <span>End-to-End Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}