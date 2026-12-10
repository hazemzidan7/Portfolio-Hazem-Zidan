import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categoryLabels, getProjectBySlug, getProjects } from "@/data/projects";
import { ProjectCover } from "@/components/project-cover";
import { StatusBadge } from "@/components/status-badge";
import { ButtonLink } from "@/components/button-link";
import { ArrowLeft, ArrowRight, ArrowUpRight, GitHubIcon } from "@/components/icons";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: project.name,
      description: project.summary,
      ...(project.cover ? { images: [{ url: project.cover.src, alt: project.cover.alt }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const all = getProjects();
  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  const cs = project.caseStudy;

  const facts = [
    { term: "Category", value: categoryLabels[project.category] },
    { term: "Status", value: <StatusBadge status={project.status} note={project.statusNote} /> },
    {
      term: "Updated",
      value: new Date(project.updatedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" }),
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <Link
        href="/projects"
        className="group mb-10 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="transition-transform duration-300 group-hover:-translate-x-0.5" />
        All projects
      </Link>

      <header className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 data-rise className="text-[clamp(2.4rem,6vw,4.25rem)] font-medium leading-[1] tracking-[-0.03em]">
            {project.name}
          </h1>
          <p
            data-rise
            style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            className="mt-6 max-w-[56ch] text-lg leading-relaxed text-ink-soft"
          >
            {project.description}
          </p>
          <div data-rise style={{ "--reveal-delay": "140ms" } as React.CSSProperties} className="mt-8 flex flex-wrap gap-3">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external icon={<ArrowUpRight />}>
                Visit live site
              </ButtonLink>
            )}
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} external variant="secondary" icon={<GitHubIcon />}>
                Source code
              </ButtonLink>
            )}
          </div>
        </div>

        <dl
          data-rise
          style={{ "--reveal-delay": "180ms" } as React.CSSProperties}
          className="grid content-start gap-5 border-t border-line pt-6 text-sm lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1"
        >
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-muted">{f.term}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div>
            <dt className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Technologies</dt>
            <dd className="flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink-soft">
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      {/* Only real screenshots are shown large; projects without one skip straight to the story. */}
      {project.cover && (
        <div data-rise style={{ "--reveal-delay": "220ms" } as React.CSSProperties} className="mt-14">
          <ProjectCover project={project} priority sizes="(min-width: 1152px) 1104px, 100vw" className="rounded-2xl" />
        </div>
      )}

      <div className="mt-20 grid gap-16 border-t border-line pt-16 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          {cs && (
            <>
              <Block title="Overview">
                <p>{cs.overview}</p>
              </Block>
              <Block title="The problem">
                <p>{cs.problem}</p>
              </Block>
              <Block title="My role">
                <p>{cs.role}</p>
              </Block>
            </>
          )}

          {project.features.length > 0 && (
            <Block title="Key features">
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 rounded-lg border border-line bg-surface p-4 text-[15px] leading-snug">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {cs?.sections.map((s) => (
            <Block key={s.heading} title={s.heading}>
              {s.body?.map((p) => <p key={p}>{p}</p>)}
              {s.points && (
                <ul className="space-y-2.5">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-line-strong" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </Block>
          ))}

          {project.gallery && project.gallery.length > 0 && (
            <Block title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.gallery.map((img) => (
                  <div key={img.src} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
                  </div>
                ))}
              </div>
            </Block>
          )}
        </div>

        <aside className="lg:col-span-3 lg:col-start-10">
          <div className="space-y-4 border-l border-line pl-5 text-sm leading-relaxed text-muted lg:sticky lg:top-28">
            <p className="font-mono text-[11px] uppercase tracking-wider">A note on privacy</p>
            <p>
              These are real business systems. Screenshots come from public pages only, and no customer, student or
              employee data is shown.
            </p>
          </div>
        </aside>
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label="Next project" className="mt-24 border-t border-line pt-10">
          <Link href={`/projects/${next.slug}`} className="group flex items-end justify-between gap-6">
            <span>
              <span className="block font-mono text-xs text-muted">Next project</span>
              <span className="mt-2 block text-3xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
                {next.name}
              </span>
            </span>
            <ArrowRight width={28} height={28} className="mb-2 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-1.5" />
          </Link>
        </nav>
      )}
    </article>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section data-reveal>
      <h2 className="mb-4 text-xl font-medium tracking-tight">{title}</h2>
      <div className="space-y-4 text-[17px] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}
