import { statusLabels } from "@/data/projects";
import type { ProjectStatus } from "@/data/types";

const dot: Record<ProjectStatus, string> = {
  live: "bg-emerald-600",
  "in-progress": "bg-amber-500",
  private: "bg-muted",
  archived: "bg-line-strong",
};

export function StatusBadge({ status, note }: { status: ProjectStatus; note?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
      <span aria-hidden className={`size-1.5 rounded-full ${dot[status]}`} />
      <span>
        {statusLabels[status]}
        {note && <span> · {note}</span>}
      </span>
    </span>
  );
}
