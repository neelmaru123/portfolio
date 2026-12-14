import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/BrandIcons";
import { HeroPhotoCard } from "@/components/HeroPhotoCard";
import { HeroSpotlight } from "@/components/HeroSpotlight";
import { HeroWordReveal } from "@/components/HeroWordReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/ui/Marquee";
import {
  isBareProfileUrl,
  isPlaceholderXUrl,
  isValidUrl,
  warnInvalidResumeUrl,
} from "@/lib/portfolio-utils";

export function Hero() {
  const { profile, skillGroups, sections } = PORTFOLIO_DATA;
  const { ui } = sections;
  const hasResume = isValidUrl(profile.resumeUrl);
  warnInvalidResumeUrl(profile.resumeUrl);
  const showX = !isPlaceholderXUrl(profile.socials.x);
  const githubLabel = isBareProfileUrl(profile.socials.github)
    ? ui.githubProfile
    : ui.githubShort;

  const allSkills = skillGroups.flatMap((group) => group.items);
  const midpoint = Math.ceil(allSkills.length / 2);
  const marqueeRowOne = allSkills.slice(0, midpoint);
  const marqueeRowTwo = allSkills.slice(midpoint);

  return (
    <section
      id="hero-section"
      className="hero-grid-bg relative overflow-hidden border-b border-line pt-28 pb-10 sm:pt-32 sm:pb-14"
    >
      <HeroSpotlight />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Top Meta Readout Row */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          <span>
            {profile.name} · {profile.role}
          </span>
          <span>{profile.specialtyLine}</span>
        </div>

        {/* Main 12-Col Asymmetric Grid */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-7">
            <h1 className="text-ink">
              <span className="sr-only">
                {profile.name}, {profile.role}:{" "}
              </span>
              <span className="text-display-hero block font-semibold">
                <HeroWordReveal
                  text={profile.tagline}
                  emphasis={profile.taglineEmphasis}
                />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.heroSummary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href="#projects"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
                >
                  <span>{ui.seeProjects}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </MagneticButton>

                {hasResume && (
                  <MagneticButton
                    href={profile.resumeUrl}
                    external
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
                  >
                    <span>{ui.resume}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </MagneticButton>
                )}

                {/* Quiet row of social icon buttons */}
                <div className="flex items-center gap-2 sm:ml-2">
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>

                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={githubLabel}
                    title={githubLabel}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>

                  {showX && (
                    <a
                      href={profile.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X (Twitter) profile"
                      title="X"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <a
                    href={`mailto:${profile.socials.email}`}
                    aria-label={`Email ${profile.name}`}
                    title={profile.socials.email}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
          </div>

          {/* Right: Photo + Signal Orb + Rotating Badge */}
          <div className="lg:col-span-5 lg:pl-4">
            <HeroPhotoCard
              src={profile.profileImage}
              alt={`${profile.name}: ${profile.role}`}
              name={profile.name}
              rotatingBadgeText={profile.rotatingBadgeText}
            />
          </div>
        </div>
      </div>

      {/* Dual opposing tech marquee */}
      <div className="mt-16 border-t border-line pt-6 sm:mt-20">
        <div className="space-y-3">
          <Marquee items={marqueeRowOne} />
          <Marquee items={marqueeRowTwo} reverse />
        </div>
      </div>
    </section>
  );
}
