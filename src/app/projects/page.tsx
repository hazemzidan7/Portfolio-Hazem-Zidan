import type { Metadata } from "next";
import { categoryLabels, getProjects, getUsedCategories } from "@/data/projects";
import { ProjectsExplorer } from "@/components/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web applications, business systems and education platforms built by Hazem Zidan — including a CRM, a learning management system and an education platform.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="mx-auto max-w-6xl px-5 pb-28 pt-32 sm:px-8 md:pt-40">
      <header className="mb-14 max-w-3xl">
        <p data-rise className="font-mono text-xs text-muted">
          <span className="text-accent">{String(projects.length).padStart(2, "0")}</span> / Projects
        </p>
        <h1
          data-rise
          style={{ "--reveal-delay": "60ms" } as React.CSSProperties}
          className="mt-5 text-[clamp(2.5rem,6vw,4.25rem)] font-medium leading-[1] tracking-[-0.03em]"
        >
          Everything I&apos;ve shipped <span className="font-serif font-normal italic text-muted">and can show.</span>
        </h1>
        <p
          data-rise
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="mt-6 text-lg leading-relaxed text-muted"
        >
          Business systems, education platforms and smaller tools. Statuses and links were checked before publishing;
          private work is left out until it can be shown safely.
        </p>
      </header>

      <ProjectsExplorer projects={projects} categories={getUsedCategories()} labels={categoryLabels} />
    </div>
  );
}
