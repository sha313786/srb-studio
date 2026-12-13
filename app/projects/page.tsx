import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}