import { AskPortfolio } from "@/components/AskPortfolio";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getSiteUrl, isPlaceholderXUrl } from "@/lib/portfolio-utils";

export default function Home() {
  const { profile, timeline, skillGroups } = PORTFOLIO_DATA;
  const siteUrl = getSiteUrl();
  const experience = timeline.find((item) => item.type === "Experience");
  const education = timeline.find((item) => item.type === "Education");

  const sameAs = [
    profile.socials.linkedin,
    profile.socials.github,
    ...(isPlaceholderXUrl(profile.socials.x) ? [] : [profile.socials.x]),
  ];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    description: profile.heroSummary,
    url: siteUrl,
    email: `mailto:${profile.socials.email}`,
    image: `${siteUrl}${profile.profileImage}`,
    sameAs,
    ...(experience
      ? {
          worksFor: {
            "@type": "Organization",
            name: experience.organization,
          },
        }
      : {}),
    ...(education
      ? {
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: education.organization,
          },
        }
      : {}),
    knowsAbout: skillGroups.flatMap((group) => group.items).slice(0, 14),
  };

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <AskPortfolio />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
