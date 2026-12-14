import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  const { timeline, sections } = PORTFOLIO_DATA;

  return (
    <Section id="experience" bordered={false}>
      <SectionHeader
        index={sections.experience.index}
        title={sections.experience.title}
        emphasis={sections.experience.emphasis}
        description={sections.experience.description}
      />

      <ExperienceTimeline timeline={timeline} />
    </Section>
  );
}
