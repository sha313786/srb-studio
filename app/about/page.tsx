import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "SRB STUDIOS — About",
    template: "%s | SRB STUDIOS",
  },
  description:
    "Software Development & Digital Solutions Agency — About SRB STUDIOS, a premium digital agency.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}