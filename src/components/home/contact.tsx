import { site } from "@/data/site";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "@/components/icons";
import { CopyEmail } from "./copy-email";

export function Contact() {
  const links = [
    { label: "GitHub", value: "github.com/hazemzidan7", href: site.github, icon: <GitHubIcon /> },
    ...(site.linkedin
      ? [{ label: "LinkedIn", value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: site.linkedin, icon: <LinkedInIcon /> }]
      : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <p data-reveal className="font-mono text-xs text-paper/60">
          <span className="text-cyan-300">04</span> / Contact
        </p>
        <h2
          id="contact-title"
          data-reveal
          className="mt-6 max-w-[16ch] text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.03em]"
        >
          Have a product to build? <span className="font-serif font-normal italic text-paper/60">Let&apos;s talk.</span>
        </h2>
        <p data-reveal className="mt-6 max-w-[48ch] text-lg leading-relaxed text-paper/70">
          I&apos;m open to software development roles and selected projects. Email is the fastest way to reach me — I
          reply in English or Arabic.
        </p>

        <div data-reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-paper px-6 text-base font-medium text-ink transition-transform duration-200 active:scale-[0.98]"
          >
            <MailIcon width={18} height={18} />
            {site.email}
            <ArrowUpRight className="transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <CopyEmail email={site.email} />
        </div>

        <ul data-reveal className="mt-16 grid gap-px overflow-hidden rounded-xl border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label} className="bg-ink">
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-paper/5"
              >
                <span className="flex items-center gap-3">
                  <span className="text-paper/60">{l.icon}</span>
                  <span>
                    <span className="block text-sm font-medium">{l.label}</span>
                    <span className="block font-mono text-xs text-paper/60">{l.value}</span>
                  </span>
                </span>
                <ArrowUpRight className="text-paper/60 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li className="bg-ink">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-paper/5"
            >
              <span className="flex items-center gap-3">
                <PhoneIcon className="text-paper/60" />
                <span>
                  <span className="block text-sm font-medium">Phone</span>
                  <span className="block font-mono text-xs text-paper/60" dir="ltr">
                    {site.phone}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="text-paper/60 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
          <li className="bg-ink">
            <div className="flex items-center gap-3 p-5">
              <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
              <span>
                <span className="block text-sm font-medium">Based in {site.location}</span>
                <span className="block font-mono text-xs text-paper/60">Works in English and Arabic</span>
              </span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
