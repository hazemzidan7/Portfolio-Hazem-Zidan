"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/data/types";
import { ProjectCard } from "./project-card";

type Filter = ProjectCategory | "all";

export function ProjectsExplorer({
  projects,
  categories,
  labels,
}: {
  projects: Project[];
  categories: ProjectCategory[];
  labels: Record<ProjectCategory, string>;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "All", count: projects.length },
    ...categories.map((c) => ({ value: c, label: labels[c], count: projects.filter((p) => p.category === c).length })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {options.map((o) => {
          const selected = filter === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(o.value)}
              className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200 ${
                selected ? "border-ink bg-ink text-paper" : "border-line-strong text-ink-soft hover:border-ink"
              }`}
            >
              {o.label}
              <span className={`font-mono text-[11px] ${selected ? "text-paper/70" : "text-muted"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} priority={i < 2} />
        ))}
      </div>
    </>
  );
}
