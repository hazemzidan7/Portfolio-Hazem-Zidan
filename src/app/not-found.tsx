import { ButtonLink } from "@/components/button-link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8">
      <p className="font-mono text-xs text-muted">
        <span className="text-accent">404</span> / Not found
      </p>
      <h1 className="mt-5 max-w-[18ch] text-[clamp(2.4rem,6vw,4rem)] font-medium leading-[1] tracking-[-0.03em]">
        This page doesn&apos;t exist <span className="font-serif font-normal italic text-muted">— yet.</span>
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/" icon={<ArrowRight />}>
          Back home
        </ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          See projects
        </ButtonLink>
      </div>
    </div>
  );
}

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};
