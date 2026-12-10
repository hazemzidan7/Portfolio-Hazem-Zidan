import { site } from "@/data/site";
import { ButtonLink } from "@/components/button-link";
import { ArrowRight, GitHubIcon, LinkedInIcon } from "@/components/icons";
import { RotatingRole } from "@/components/hero/rotating-role";
import { StackDiagram } from "@/components/hero/stack-diagram";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(8,145,178,0.14),rgba(37,99,235,0.08),transparent)] blur-2xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 md:pt-40 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <p data-rise className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-600" />
            Head of Technology · {site.location}
          </p>

          <h1
            id="hero-title"
            data-rise
            style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
            className="text-[clamp(2.75rem,7.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.035em]"
          >
            Hazem <span className="text-gradient">Zidan</span>
          </h1>

          <p
            data-rise
            style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
            className="mt-5 font-serif text-[clamp(1.6rem,3.6vw,2.6rem)] italic leading-tight text-muted"
          >
            <RotatingRole roles={site.rotatingRoles} />
          </p>

          <p
            data-rise
            style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
            className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-soft"
          >
            {site.intro}
          </p>

          <div
            data-rise
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            className="mt-9 flex flex-wrap items-center gap-2 sm:gap-3"
          >
            <ButtonLink href="/#projects" icon={<ArrowRight />}>
              View projects
            </ButtonLink>
            <ButtonLink href="/#contact" variant="secondary">
              Contact me
            </ButtonLink>
            <div className="flex items-center gap-1 sm:ml-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <GitHubIcon width={18} height={18} />
                <span className="sr-only">GitHub profile (opens in a new tab)</span>
              </a>
              {site.linkedin && (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  <LinkedInIcon width={18} height={18} />
                  <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div data-rise style={{ "--reveal-delay": "200ms" } as React.CSSProperties} className="lg:col-span-5">
          <StackDiagram />
        </div>
      </div>
    </section>
  );
}
