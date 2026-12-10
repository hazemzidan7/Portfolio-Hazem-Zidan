import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { education } from "@/data/education";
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
              stack. I studied Computers and Information Technology, and I&apos;ve completed the preliminary stage of a
              Master&apos;s in Software Engineering.
            </p>
            <p>
              I founded EDUZAH, an education and training company in Upper Egypt. Most of what I build runs inside it:
              the website and learning platform, the CRM our sales team uses every day, and the LMS for our training
              programs. Working this close to the business means I design for the people using the system — and I see
              what happens when it breaks.
            </p>
            <p>
              I care about clear interfaces, data that stays correct, and access rules enforced where they can&apos;t be
              bypassed. I also teach, and I use AI tools as part of a disciplined development workflow.
            </p>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-24 grid gap-8 md:grid-cols-12">
          <h3 data-reveal className="font-mono text-xs text-muted md:col-span-3 md:pt-1">
            Experience
          </h3>
          <ol className="md:col-span-9">
            {experience.map((item) => (
              <li
                key={`${item.organization}-${item.role}`}
                data-reveal
                className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-8"
              >
                <p className="font-mono text-xs text-muted sm:pt-1.5">
                  {item.period}
                  {item.current && <span className="sr-only"> (current)</span>}
                </p>
                <div>
                  <h4 className="text-lg font-medium tracking-tight">
                    {item.role} <span className="text-muted">· {item.organization}</span>
                  </h4>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.summary}</p>
                  <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-ink-soft">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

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
                <p className="mt-1 text-sm text-muted">
                  {[e.institution, e.period, e.note].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
