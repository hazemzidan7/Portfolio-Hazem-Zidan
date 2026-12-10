import Link from "next/link";
import { getFeaturedProjects, getProjects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { ArrowRight } from "@/components/icons";

export function SelectedProjects() {
  const featured = getFeaturedProjects(4);
  const total = getProjects().length;

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <SectionHeading id="projects-title" index="01" eyebrow="Selected work" title="Real products, running real operations.">
          Systems I designed and built for a training company — used daily for sales, training and enrollment.
        </SectionHeading>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 border-b border-line-strong pb-1 text-sm font-medium transition-colors hover:border-ink"
          >
            View all {total} projects
            <ArrowRight className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
