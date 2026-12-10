import Link from "next/link";
import type { Project } from "@/data/types";
import { categoryLabels } from "@/data/projects";
import { ProjectCover } from "./project-cover";
import { StatusBadge } from "./status-badge";
import { ArrowUpRight, GitHubIcon } from "./icons";

/**
 * Whole card links to the project page (stretched link); live demo and source
 * links sit above it so each target stays separately focusable.
 */
export function ProjectCard({ project, index, priority }: { project: Project; index?: number; priority?: boolean }) {
  return (
    <article
      data-reveal
      style={index !== undefined ? ({ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties) : undefined}
      className="group relative flex flex-col rounded-2xl border border-line bg-surface p-3 transition-[transform,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_28px_56px_-36px_rgb(20_20_19/0.45)] focus-within:border-line-strong"
    >
      <ProjectCover project={project} priority={priority} />

      <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{categoryLabels[project.category]}</span>
          <StatusBadge status={project.status} note={project.statusNote} />
        </div>

        <h3 className="text-xl font-medium tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center gap-1 pt-6 text-sm">
          <span className="mr-auto inline-flex items-center gap-1.5 font-medium">
            {project.caseStudy ? "Read case study" : "View project"}
            <ArrowUpRight className="transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 rounded-full px-3 py-1.5 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              Live<span className="sr-only"> demo of {project.name} (opens in a new tab)</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <GitHubIcon />
              <span className="sr-only">Source code of {project.name} on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
