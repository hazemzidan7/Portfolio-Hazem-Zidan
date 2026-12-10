import Image from "next/image";
import type { Project } from "@/data/types";

/**
 * Shows the real screenshot when one exists. Otherwise renders a designed,
 * clearly-labelled placeholder — never a made-up interface.
 */
export function ProjectCover({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-paper ${className}`}>
      {project.cover ? (
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
      ) : (
        <Placeholder project={project} />
      )}
    </div>
  );
}

function Placeholder({ project }: { project: Project }) {
  const initials = project.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3);

  return (
    <div
      role="img"
      aria-label={`${project.name}: screenshot not available yet`}
      className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(to_right,rgb(20_20_19/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(20_20_19/0.05)_1px,transparent_1px)] bg-[size:32px_32px] p-5 transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
    >
      <span className="self-start whitespace-nowrap rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-muted">
        Screenshot coming soon
      </span>
      <span aria-hidden className="block font-serif text-7xl leading-none tracking-tight text-ink/85 sm:text-8xl">
        {initials}
      </span>
    </div>
  );
}
