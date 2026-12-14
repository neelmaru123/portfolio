import { PORTFOLIO_DATA } from "@/data/portfolio";
import { SkillsBento } from "@/components/SkillsBento";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  const { skillGroups, projects, sections } = PORTFOLIO_DATA;
  const totalTools = skillGroups.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <Section id="skills">
      <SectionHeader
        index={sections.skills.index}
        title={sections.skills.title}
        emphasis={sections.skills.emphasis}
        aside={
          <div className="max-w-md space-y-2 lg:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {totalTools} tools in {skillGroups.length} areas
            </p>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {sections.skills.description}
            </p>
          </div>
        }
      />

      <SkillsBento skillGroups={skillGroups} projects={projects} />
    </Section>
  );
}
