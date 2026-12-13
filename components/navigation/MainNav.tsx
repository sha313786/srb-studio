"use client";

import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";

export function MainNav() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/process", label: "Process" },
    { href: "/contact", label: "Contact" },
  ];

  const isDark = theme === "dark";

  return (
    <nav
      className={`sticky top-0 z-40 border-b backdrop-blur-md px-4 sm:px-6 py-4 transition-colors ${
        isDark
          ? "border-slate-800/80 bg-[#070b13]/85"
          : "border-slate-200/90 bg-white/90 shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 group"
          aria-label="SRB STUDIOS home"
        >
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent group-hover:opacity-90 transition">
            SRB STUDIOS
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition border ${
                isDark
                  ? "border-transparent text-slate-300 hover:text-white hover:border-slate-800 hover:bg-slate-900/60"
                  : "border-transparent text-slate-700 hover:text-cyan-600 hover:border-cyan-200 hover:bg-cyan-50"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className={`ml-2 flex h-8 w-8 items-center justify-center rounded-xl border transition ${
              isDark
                ? "border-slate-800 text-amber-400 hover:bg-slate-900"
                : "border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className={`md:hidden flex items-center justify-center h-9 w-9 rounded-xl border transition ${
            isDark ? "border-slate-800 text-slate-300" : "border-slate-200 text-slate-700"
          }`}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className={`md:hidden fixed inset-0 z-50 flex flex-col ${
            isDark ? "bg-[#070b13] text-white" : "bg-white text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <span className="font-black text-lg tracking-tight bg-gradient-to-r from-amber-200 to-amber-500 bg-clip-text text-transparent">
              SRB STUDIOS
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl p-1.5 hover:bg-slate-800"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col gap-2 px-6 py-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-semibold transition ${
                  isDark
                    ? "text-slate-200 hover:bg-slate-900"
                    : "text-slate-800 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setMobileOpen(false);
              }}
              className={`mt-4 flex items-center gap-2 px-4 py-3 rounded-xl text-base font-semibold border ${
                isDark
                  ? "border-slate-800 text-slate-200 bg-slate-900/40"
                  : "border-slate-200 text-slate-800 bg-slate-50"
              }`}
            >
              {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
              <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </nav>
        </div>
      )}
    </nav>
  );
}