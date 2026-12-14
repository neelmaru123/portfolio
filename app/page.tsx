import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
