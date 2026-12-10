"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through role titles. Screen readers get the full list once (sr-only),
 * the animated word is hidden from them so it is never announced repeatedly.
 */
export function RotatingRole({ roles, interval = 2800 }: { roles: readonly string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % roles.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [roles.length, interval]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="relative inline-grid">
        {/* Reserve the width of the longest role to avoid layout shift. */}
        {roles.map((r) => (
          <span key={r} className="invisible col-start-1 row-start-1">
            {r}
          </span>
        ))}
        <span key={index} className="role-in col-start-1 row-start-1 text-ink">
          {roles[index]}
        </span>
      </span>
    </>
  );
}
