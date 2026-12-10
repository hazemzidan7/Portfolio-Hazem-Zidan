import { skills } from "@/data/skills";
import { education } from "@/data/education";
import { certifications, highlights } from "@/data/credentials";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="about-title"
          index="02"
          eyebrow="About"
          title={
            <>
              Engineering, design and business —{" "}
              <span className="font-serif font-normal italic text-muted">in one person.</span>
            </>
          }
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3" aria-hidden />
          <div data-reveal className="space-y-5 text-[17px] leading-relaxed text-ink-soft md:col-span-8">
            <p>
              I&apos;m a software developer with about four years of frontend experience, now working across the full
              stack. I studied Computers and Information Technology — graduating first in my faculty — and I&apos;ve
              completed the preliminary stage of a Master&apos;s in Software Engineering.
            </p>
            <p>
              At EDUZAH, an education and training company in Upper Egypt, I lead everything technical. Most of what I build runs inside it:
              the website and learning platform, the CRM our sales team uses every day, and the LMS for our training
              programs. Working this close to the business means I design for the people using the system — and I see
              what happens when it breaks.
            </p>
            <p>
              Alongside building, I&apos;ve taught web development and networking to more than 750 students. I care about
              clear interfaces, data that stays correct, and access rules enforced where they can&apos;t be bypassed —
              and I use AI tools as part of a disciplined development workflow.
            </p>
          </div>
        </div>

        {/* Highlights */}
        <dl data-reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 lg:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col-reverse gap-2 bg-surface p-6 sm:p-7">
              <dt className="text-sm leading-snug text-muted">{h.label}</dt>
              <dd className="text-4xl font-medium tracking-tight sm:text-5xl">{h.value}</dd>
            </div>
          ))}
        </dl>

        {/* Skills */}
        <div className="mt-20 grid gap-8 md:grid-cols-12">
          <h3 data-reveal className="font-mono text-xs text-muted md:col-span-3 md:pt-1">
            Skills & tools
          </h3>
          <dl data-reveal className="grid gap-x-8 gap-y-7 sm:grid-cols-2 md:col-span-9 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.label}>
                <dt className="mb-2.5 text-sm font-medium">{group.label}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink-soft transition-colors hover:border-ink"
                    >
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Education */}
        <div className="mt-20 grid gap-8 md:grid-cols-12">
          <h3 data-reveal className="font-mono text-xs text-muted md:col-span-3 md:pt-1">
            Education
          </h3>
          <ul data-reveal className="grid gap-6 sm:grid-cols-2 md:col-span-9">
            {education.map((e) => (
              <li key={e.qualification} className="border-l border-line-strong pl-4">
                <p className="font-medium">{e.qualification}</p>
                <p className="mt-1 text-sm text-muted">{[e.institution, e.period].filter(Boolean).join(" · ")}</p>
                {e.note && <p className="mt-1 text-sm font-medium text-accent">{e.note}</p>}
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="mt-20 grid gap-8 md:grid-cols-12">
          <h3 data-reveal className="font-mono text-xs text-muted md:col-span-3 md:pt-1">
            Certificates
          </h3>
          <ul data-reveal className="md:col-span-9">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-0.5 border-b border-line py-3.5 first:pt-0 sm:grid-cols-[1fr_1fr_auto]"
              >
                <span className="font-medium">{c.name}</span>
                <span className="order-3 col-span-2 text-sm text-muted sm:order-none sm:col-span-1">{c.issuer}</span>
                <span className="font-mono text-xs text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
