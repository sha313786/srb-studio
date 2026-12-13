"use client";

import { useTheme } from "@/context/ThemeContext";
import { PROJECTS } from "@/lib/data";
import { ExternalLink, Code } from "lucide-react";

export function ProjectsSection() {
  const { isDark } = useTheme();

  return (
    <section
      id="projects"
      className={`relative z-10 px-4 sm:px-6 py-24 border-t transition-colors ${
        isDark ? "border-slate-800/80 bg-[#070b13]" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Portfolio
          </h2>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-4 ${isDark ? "text-white" : "text-slate-950"}`}>
            Featured Work
          </h1>
          <p className={`mt-4 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Verified production software, applications, and web infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className={`rounded-3xl border p-8 transition-all flex flex-col justify-between ${
                isDark
                  ? "border-slate-800 bg-[#0e1625] hover:border-amber-400/50"
                  : "border-slate-200 bg-white shadow-sm hover:border-amber-400"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">
                    ● {project.status}
                  </span>
                </div>

                <h3 className={`text-2xl font-black mb-3 ${isDark ? "text-white" : "text-slate-950"}`}>
                  {project.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs px-2.5 py-1 rounded-lg border font-mono ${
                        isDark
                          ? "border-slate-800 bg-slate-900/80 text-slate-300"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/60">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition"
                  >
                    <span>Live Preview</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.githubUrl && project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-bold transition ${
                      isDark ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Code size={14} />
                    <span>Repository</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}