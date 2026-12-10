import Link from "next/link";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Designed and built by me.
        </p>
        <Link href="/#top" className="font-mono text-xs transition-colors hover:text-ink">
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
