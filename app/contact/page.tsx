import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ContactSection />
      <Footer />
    </main>
  );
}