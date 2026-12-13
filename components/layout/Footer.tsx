"use client";

import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`relative z-10 border-t transition-colors ${
      isDark ? "border-slate-800/80 bg-[#060911] text-slate-400" : "border-slate-200 bg-white text-slate-600 shadow-sm"
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="flex items-center gap-3 mb-8">
          <div>
            <span className={`text-lg font-black tracking-tight ${isDark ? "text-white" : "text-slate-950"}`}>
              SRB STUDIOS
            </span>
            <span className="block text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-500">
              Digital Solutions Agency
            </span>
          </div>
        </div>

        <p className={`text-xs leading-relaxed max-w-md mb-8 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Premium software development and digital solutions agency. We build modern, scalable, and secure digital products for businesses worldwide.
        </p>

        <div className={`grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 border-b pb-8 ${isDark ? "border-slate-800/80" : "border-slate-200"}`}>
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
              Solutions
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  Web Applications
                </Link>
              </li>
              <li>
                <Link href="/services" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  UI/UX Design
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
              Company
            </p>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`text-sm transition hover:underline ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
              Connect
            </p>
            <ul className="space-y-2">
              <li>
                <a href="mailto:srbstudiosofficial@gmail.com" className={`flex items-center gap-2 text-sm transition ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  <Mail size={14} className="text-emerald-400" />
                  srbstudiosofficial@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917559084152" className={`flex items-center gap-2 text-sm transition ${isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"}`}>
                  <Phone size={14} className="text-amber-400" />
                  +91 7559084152
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className={isDark ? "text-slate-500" : "text-slate-600"}>
            © {new Date().getFullYear()} SRB STUDIOS. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 font-medium">
            <span className={isDark ? "text-slate-500" : "text-slate-600"}>Designed & Engineered by</span>
            <span className="font-extrabold text-cyan-400 tracking-wide">SRB STUDIOS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}