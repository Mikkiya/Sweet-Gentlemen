import Link from "next/link";
import { clsx } from "clsx";

type LogoProps = {
  variant?: "full" | "compact";
  tone?: "ink" | "light";
  className?: string;
};

/**
 * Wordmark rendered as styled text until the real vector logo (requested in
 * DESIGN.md §6) is supplied. Swap the inner markup for an inlined SVG when
 * available — the layout (stacked, centred, hairline rules) will be unchanged.
 */
export function Logo({ variant = "full", tone = "ink", className }: LogoProps) {
  const color = tone === "light" ? "text-cream" : "text-plum";
  const sweetSize = variant === "full" ? "text-[36px]" : "text-[30px]";

  return (
    <Link
      href="/"
      aria-label="Sweet Gentlemen, home"
      className={clsx("flex flex-col items-center gap-1 no-underline", color, className)}
    >
      <span
        className={clsx("font-[family-name:var(--font-display)] leading-[0.9] italic", sweetSize)}
      >
        Sweet
      </span>
      <span className="label flex items-center gap-2 text-[8px] tracking-[0.44em] whitespace-nowrap">
        <span className="h-px w-5 bg-current" aria-hidden="true" />
        <span className="-mr-[0.44em]">Gentlemen</span>
        <span className="h-px w-5 bg-current" aria-hidden="true" />
      </span>
    </Link>
  );
}
