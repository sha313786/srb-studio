"use client";

import { useTheme } from "@/context/ThemeContext";
import { Calendar, Microscope, Palette, Code, Zap, Shield } from "lucide-react";

export function ProcessSection() {
  const { isDark } = useTheme();

  const steps = [
    {
      id: 1,
      title: "Discovery",
      description: "We begin by understanding your business goals, target audience, and requirements. Through workshops and research, we identify the key features and technical needs for your project.",
      icon: Calendar,
    },
    {
      id: 2,
      title: "Planning",
      description: "We create a detailed project plan including architecture, technology stack, timelines, and milestones. This phase ensures clarity and alignment before development begins.",
      icon: Microscope,
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Our designers create wireframes and high-fidelity mockups focused on user experience and visual appeal. We ensure the design is both beautiful and functional, with intuitive navigation.",
      icon: Palette,
    },
    {
      id: 4,
      title: "Development",
      description: "Using modern technologies and best practices, we build your custom solution. Following agile methodology, we deliver incremental value through regular sprints and continuous feedback.",
      icon: Code,
    },
    {
      id: 5,
      title: "Testing",
      description: "Comprehensive testing including unit tests, integration tests, and user acceptance testing. We ensure performance, security, and compatibility across all devices and browsers before launch.",
      icon: Shield,
    },
    {
      id: 6,
      title: "Deployment",
      description: "We deploy your solution to production with minimal downtime. Our DevOps setup ensures smooth deployment, domain configuration, and post-launch monitoring for a successful launch.",
      icon: Zap,
    },
  ];

  return (
    <section
      id="process"
      className={`relative z-10 px-4 sm:px-6 py-24 border-t transition-colors ${
        isDark ? "border-slate-800/80 bg-[#070b13]" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-500">
            Our Process
          </h2>
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-4 ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            How We Work
          </h1>
          <p className={`mt-4 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            A transparent, collaborative process designed for success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`rounded-2xl border p-6 sm:p-8 transition-all ${
                isDark
                  ? "border-slate-700/50 bg-[#0e1625] hover:border-cyan-400/50"
                  : "border-slate-200 bg-white hover:border-cyan-400"
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0e1625]/60 border-emerald-500/30 text-cyan-500 border border-cyan-500/20 mb-6`}
              >
                <step.icon size={22} />
              </div>
              <h3 className={`font-bold text-lg mb-3 ${isDark ? "text-white" : "text-slate-950"}`}>
                {step.title}
              </h3>
              <p className={`text-sm ${isDark ? "text-slate-300" : "text-slate-600"} leading-relaxed`}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}