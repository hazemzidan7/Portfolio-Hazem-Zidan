"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds data-visible="true" to every [data-reveal] element once it scrolls into view.
 * One observer for the whole page keeps the cost tiny; a MutationObserver picks up
 * elements rendered later (e.g. after filtering projects).
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-visible", "true");
    // Tells the fail-safe in layout.tsx that reveal is working.
    document.documentElement.setAttribute("data-reveal-ready", "");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll('[data-reveal]:not([data-visible="true"])').forEach((el) => io.observe(el));

    watch(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches("[data-reveal]")) io.observe(node);
            watch(node);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
