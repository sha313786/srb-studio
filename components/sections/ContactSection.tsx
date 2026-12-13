"use client";

import { useTheme } from "@/context/ThemeContext";
import { Mail, Phone, MapPin, Globe, } from "lucide-react";

export function ContactSection() {
  const { isDark } = useTheme();

  return (
    <section
      id="contact"
      className={`relative z-10 px-4 sm:px-6 py-24 border-t transition-colors ${
        isDark ? "border-slate-800/80 bg-[#070b13]" : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Get in Touch
          </h2>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-4 ${isDark ? "text-white" : "text-slate-950"}`}>
            Let's Build Something Great
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <InfoItem
                icon={Mail}
                label="Email"
                value="srbstudiosofficial@gmail.com"
                isDark={isDark}
              />
              <InfoItem
                icon={Phone}
                label="Phone"
                value="+91 7559084152"
                isDark={isDark}
              />
              <InfoItem
                icon={MapPin}
                label="Location"
                value="SRB Studios, Kerala, India"
                isDark={isDark}
              />
              <InfoItem
                icon={Globe}
                label="Website"
                value="sha313786.github.io/srb-studios/"
                isDark={isDark}
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className={`rounded-3xl border p-6 sm:p-8 shadow-2xl ${
              isDark ? "border-slate-700 bg-[#0e1625]" : "border-slate-200 bg-white"
          }`}>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <InputField label="Name" placeholder="Your name" isDark={isDark} />
                <InputField label="Email" placeholder="your@email.com" type="email" isDark={isDark} />
              </div>
              <SelectField label="Project Type" isDark={isDark} />
              <TextAreaField label="Message" placeholder="Tell us about your project..." isDark={isDark} />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-8 py-4 text-sm font-black text-slate-950 shadow-xl shadow-amber-400/20 hover:brightness-110 active:scale-95 transition w-full justify-center"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoItem({ icon: Icon, label, value, isDark }: any) {
  return (
    <div>
      <Icon size={20} className="text-amber-400 mb-3" />
      <h3 className={`font-bold text-lg mb-2 ${isDark ? "text-white" : "text-slate-950"}`}>{label}</h3>
      <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>{value}</p>
    </div>
  );
}

function InputField({ label, placeholder, type = "text", isDark }: any) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{label}</label>
      <input
        type={type}
        className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
          isDark ? "border-slate-700 bg-slate-900 text-white placeholder-slate-400" : "border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-500"
        }`}
        placeholder={placeholder}
      />
    </div>
  );
}

function SelectField({ label, isDark }: any) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{label}</label>
      <select className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 ${
        isDark ? "border-slate-700 bg-slate-900 text-white" : "border-slate-300 bg-slate-50 text-slate-900"
      }`}>
        <option>Website Development</option>
        <option>Web Application</option>
        <option>Custom Software</option>
      </select>
    </div>
  );
}

function TextAreaField({ label, placeholder, isDark }: any) {
  return (
    <div>
      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">{label}</label>
      <textarea className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 h-28 ${
        isDark ? "border-slate-700 bg-slate-900 text-white placeholder-slate-400" : "border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-500"
      }`} placeholder={placeholder} />
    </div>
  );
}