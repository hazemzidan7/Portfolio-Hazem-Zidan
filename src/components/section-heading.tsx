import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
  id,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <div data-reveal className="mb-10 grid gap-4 md:mb-14 md:grid-cols-12 md:gap-8">
      <p className="font-mono text-xs text-muted md:col-span-3 md:pt-3">
        <span className="text-accent">{index}</span> / {eyebrow}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="max-w-[20ch] text-3xl font-medium leading-[1.1] tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {children && <div className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-muted">{children}</div>}
      </div>
    </div>
  );
}
