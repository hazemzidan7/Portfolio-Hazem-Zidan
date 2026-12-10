import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink-soft shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_6px_18px_-8px_rgb(20_20_19/0.5)]",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-surface",
  ghost: "text-ink hover:bg-ink/5",
};

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
}

/** A link that looks like a button. External links open in a new tab with safe rel. */
export function ButtonLink({ variant = "primary", icon, external, className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm sm:px-5 font-medium transition-[background-color,border-color,transform,box-shadow] duration-200 ease-out-soft active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {icon && (
        <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-px">
          {icon}
        </span>
      )}
    </Link>
  );
}
