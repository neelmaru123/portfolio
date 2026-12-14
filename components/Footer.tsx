import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  BackToTopButton,
  ContactActions,
} from "@/components/ContactActions";

function renderHeadlineWithEmphasis(title: string, emphasis?: string) {
  if (!emphasis) return title;
  const idx = title.toLowerCase().indexOf(emphasis.toLowerCase());
  if (idx === -1) return title;

  return (
    <>
      {title.slice(0, idx)}
      <em className="font-serif font-normal italic tracking-normal text-accent">
        {title.slice(idx, idx + emphasis.length)}
      </em>
      {title.slice(idx + emphasis.length)}
    </>
  );
}

export function Footer() {
  const { profile, sections } = PORTFOLIO_DATA;
  const { contact } = sections;

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-line bg-bg pt-24 pb-8 sm:pt-32"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
          {contact.index}
        </p>

        <h2 className="text-display-hero mt-4 max-w-5xl font-semibold text-ink">
          {renderHeadlineWithEmphasis(contact.title, contact.emphasis)}
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {contact.description}
        </p>

        {/* Oversized Email Link with Underline Sweep */}
        <div className="mt-10 border-y border-line py-8">
          <a
            href={`mailto:${profile.socials.email}`}
            className="group relative inline-block max-w-full break-all text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-accent sm:text-4xl lg:text-5xl"
          >
            <span>{profile.socials.email}</span>
            <span
              aria-hidden="true"
              className="mt-2 block h-[2px] w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </a>

          <div className="mt-8">
            <ContactActions />
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; {profile.copyrightYear} {profile.name} · {profile.role}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span>{profile.location}</span>
            <BackToTopButton />
          </div>
        </div>

        {/* Huge Clipped Wordmark at the Very Bottom */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden border-t border-line pt-4 select-none"
        >
          <p className="bg-gradient-to-b from-ink/20 via-ink/10 to-transparent bg-clip-text text-center text-[clamp(3.2rem,14.5vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.05em] text-transparent uppercase">
            {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
