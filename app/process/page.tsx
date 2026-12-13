import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ProcessSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}