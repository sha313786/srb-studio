"use client";

import { useTheme } from "@/context/ThemeContext";
import { Building, Users, Laptop } from "lucide-react";

export function AboutSection() {
  const { isDark } = useTheme();

  return (
    <section
      id="about"
      className={`relative z-10 px-4 sm:px-6 py-24 border-t transition-colors ${
        isDark ? "border-slate-800/80 bg-[#070b13]" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500">
              About SRB STUDIOS
            </h2>
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-4 ${
                isDark ? "text-white" : "text-slate-950"
              }`}
            >
              Software Development & <span className="text-amber-400">Digital Solutions</span>
            </h1>
            <p className={`mt-6 text-sm sm:text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              SRB STUDIOS is a premium digital agency specializing in custom software development, web applications, and digital solutions for modern businesses. We combine technical expertise with creative design to deliver projects that drive growth and innovation.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <Building size={20} className="text-emerald-500 shrink-0 mt-1" />
                <div>
                  <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>Our Mission</h3>
                  <p className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    To empower businesses with custom digital solutions that are scalable, secure, and built to last.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users size={20} className="text-cyan-500 shrink-0 mt-1" />
                <div>
                  <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>Our Vision</h3>
                  <p className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    To become a leading global digital agency known for technical excellence and creative innovation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Laptop size={20} className="text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>Our Values</h3>
                  <p className={`mt-1 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                    Quality • Performance • Security • Maintainability • Accessibility
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`relative rounded-3xl border p-6 sm:p-8 shadow-2xl ${
              isDark ? "border-slate-700 bg-[#0e1625]" : "border-slate-200 bg-white shadow-md"
            }`}
          >
            <div className={`absolute top-0 right-0 h-96 w-96 rounded-full blur-3xl ${isDark ? "bg-emerald-500/10" : "bg-cyan-500/10"}`} />
            <div className="relative z-10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-4">
                Our Team & Culture
              </h3>
              <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"} leading-relaxed`}>
                Founded by industry veterans with decades of combined experience in software development, UI/UX design, and digital strategy. Our team of experts brings diverse skills and perspectives to every project, ensuring comprehensive solutions tailored to your unique needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}