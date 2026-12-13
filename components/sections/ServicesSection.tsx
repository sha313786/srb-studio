"use client";

import { useTheme } from "@/context/ThemeContext";
import { Building, Laptop, Users, Globe, Phone, Shield } from "lucide-react";

export function ServicesSection() {
  const { isDark } = useTheme();

  const services = [
    {
      id: 1,
      title: "Website Development",
      description: "Custom, high-performance websites built with modern technologies. From landing pages to complex web applications.",
      icon: Building,
    },
    {
      id: 2,
      title: "Web Application Development",
      description: "Full-stack web applications tailored to your business needs. Scalable architectures and seamless user experiences.",
      icon: Laptop,
    },
    {
      id: 3,
      title: "Custom Software Development",
      description: "Bespoke software solutions designed to solve unique business challenges from desktop to enterprise systems.",
      icon: Users,
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Intuitive and beautiful user interfaces combined with seamless user experiences designed for your users.",
      icon: Globe,
    },
    {
      id: 5,
      title: "E-commerce Development",
      description: "Secure and scalable online stores built for conversion. From product catalogs to payment integrations.",
      icon: Phone,
    },
    {
      id: 6,
      title: "API Integration",
      description: "Seamless connectivity between your existing systems and new applications to streamline operations.",
      icon: Shield,
    },
  ];

  return (
    <section
      id="services"
      className={`relative z-10 px-4 sm:px-6 py-20 border-t transition-colors ${
        isDark ? "border-slate-800/80 bg-slate-950/60" : "border-slate-200 bg-white"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Expertise
          </h2>
          <p className={`mt-2 text-3xl font-black sm:text-4xl ${isDark ? "text-white" : "text-slate-950"}`}>
            Our Services
          </p>
          <p className={`mt-3 text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            Professional digital solutions tailored to your unique requirements.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className={`rounded-3xl border p-6 sm:p-7 transition-all ${
                isDark
                  ? "border-slate-800 bg-[#0e1625] hover:border-amber-400/50"
                  : "border-slate-200 bg-white shadow-sm hover:border-amber-400"
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20 mb-4">
                <service.icon size={22} />
              </div>
              <h3 className={`text-base sm:text-lg font-bold ${isDark ? "text-white" : "text-slate-950"}`}>
                {service.title}
              </h3>
              <p className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}