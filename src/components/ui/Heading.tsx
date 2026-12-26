import type { ReactNode } from "react";
import { clsx } from "clsx";

type HeadingLevel = 1 | 2 | 3 | 4;

type HeadingSize = "display-xl" | "display-lg" | "display-md" | "h2" | "h3" | "quote" | "stat";

const sizeClasses: Record<HeadingSize, string> = {
  "display-xl": "text-[length:var(--text-display-xl)] leading-[1.02] tracking-[-0.015em]",
  "display-lg": "text-[length:var(--text-display-lg)] leading-[1.02] tracking-[-0.015em]",
  "display-md": "text-[length:var(--text-display-md)] leading-[1.08]",
  h2: "text-[length:var(--text-h2)] leading-[1.1]",
  h3: "text-[length:var(--text-h3)] leading-[1.2]",
  quote: "font-italic text-[length:var(--text-quote)] italic leading-[1.3]",
  stat: "text-[length:var(--text-stat)] leading-none",
};

type HeadingProps = {
  level?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
};

export function Heading({ level = 2, size = "h2", className, children }: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
  return <Tag className={clsx(sizeClasses[size], className)}>{children}</Tag>;
}

/** Wraps the single emotional word a headline wants to italicise, e.g. {" "}<Em>sweet.</Em> */
export function Em({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={clsx("italic not-italic", className)}>{children}</em>;
}
