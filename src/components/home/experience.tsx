import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow="Experience"
          title={
            <>
              Building, supporting <span className="font-serif font-normal italic text-muted">and teaching.</span>
            </>
          }
        >
          From IT operations and classrooms to founding a company and building its systems.
        </SectionHeading>

        <ol className="relative md:ml-[25%]">
          {/* Timeline rail */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
          {experience.map((item) => (
            <li key={`${item.organization}-${item.role}`} data-reveal className="relative pb-14 pl-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 size-[11px] rounded-full border-2 ${
                  item.current ? "border-accent bg-accent" : "border-line-strong bg-paper"
                }`}
              />
              <p className="font-mono text-xs text-muted">
                {item.period}
                {item.location && <> · {item.location}</>}
                {item.current && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-accent">Current</span>}
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{item.role}</h3>
              <p className="text-[17px] text-muted">{item.organization}</p>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">{item.summary}</p>
              <ul className="mt-4 grid max-w-[62ch] gap-2 text-[15px] leading-relaxed text-ink-soft">
                {item.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
