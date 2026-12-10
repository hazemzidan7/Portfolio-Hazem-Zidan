"use client";

import { useEffect, useState } from "react";

const layers = [
  {
    key: "problem",
    label: "Problem",
    tools: "Workflow · Users · Constraints",
    note: "Start from how the business actually works — who does what, and where it breaks.",
    example: "CRM: leads arrived as mixed Arabic/English spreadsheets.",
  },
  {
    key: "interface",
    label: "Interface",
    tools: "React · Next.js · Tailwind",
    note: "Clear, bilingual, responsive screens designed around real tasks.",
    example: "LMS: a nine-step application form with validation.",
  },
  {
    key: "logic",
    label: "Logic",
    tools: "Server actions · Cloud Functions",
    note: "Rules, imports, approvals and automation live on the server.",
    example: "CRM: duplicate detection before any record is written.",
  },
  {
    key: "data",
    label: "Data",
    tools: "PostgreSQL · Firestore",
    note: "Access rules enforced by the database, not only the interface.",
    example: "Reports: Row Level Security scopes each engineer to one center.",
  },
] as const;

/**
 * The hero's single visual idea: how a product is built, layer by layer.
 * It cycles on its own; hovering, focusing or clicking a layer takes over.
 */
export function StackDiagram() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % layers.length), 3200);
    return () => window.clearInterval(id);
  }, [auto]);

  const select = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const current = layers[active];

  return (
    <figure
      className="relative rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_0_rgb(255_255_255)_inset,0_24px_48px_-32px_rgb(20_20_19/0.35)] sm:p-6"
      aria-labelledby="stack-caption"
    >
      <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-muted">
        <span id="stack-caption">how-i-build.ts</span>
        <span className="flex items-center gap-1.5">
          <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden />
          {auto ? "running" : "paused"}
        </span>
      </div>

      <div className="relative pl-6">
        {/* Rail with a travelling signal */}
        <div aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-line-strong">
          {auto && <span className="signal absolute -left-[2.5px] size-1.5 rounded-full bg-accent" />}
        </div>

        <ol className="space-y-1.5" role="list">
          {layers.map((layer, i) => {
            const isActive = i === active;
            return (
              <li key={layer.key} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-6 top-1/2 size-[11px] -translate-y-1/2 rounded-full border transition-colors duration-300 ${
                    isActive ? "border-accent bg-accent" : "border-line-strong bg-surface"
                  }`}
                />
                <button
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => select(i)}
                  onFocus={() => select(i)}
                  onClick={() => select(i)}
                  className={`flex w-full items-baseline justify-between gap-4 rounded-lg px-3 py-2.5 text-left transition-colors duration-300 ${
                    isActive ? "bg-paper" : "hover:bg-paper/60"
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                    <span className={`text-[15px] font-medium transition-colors ${isActive ? "text-ink" : "text-muted"}`}>
                      {layer.label}
                    </span>
                  </span>
                  <span className="hidden truncate font-mono text-[11px] text-muted sm:inline">{layer.tools}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className="mt-5 min-h-[5.5rem] border-t border-line pt-4" aria-live={auto ? "off" : "polite"}>
        <p className="text-sm leading-relaxed text-ink-soft">{current.note}</p>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
          <span className="text-accent">→</span> {current.example}
        </p>
      </figcaption>
    </figure>
  );
}
