import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectsIndex } from "@/components/ProjectsIndex";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProjectsSection() {
  const { projects, sections } = PORTFOLIO_DATA;

  return (
    <Section id="projects">
      <SectionHeader
        index={sections.work.index}
        title={sections.work.title}
        emphasis={sections.work.emphasis}
        description={sections.work.description}
      />

      <ProjectsIndex projects={projects} />
    </Section>
  );
}
