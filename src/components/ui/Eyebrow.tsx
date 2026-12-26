import type { ReactNode } from "react";
import { clsx } from "clsx";

type EyebrowProps = {
  rules?: "left" | "both" | "none";
  tone?: "default" | "light";
  className?: string;
  children: ReactNode;
};

export function Eyebrow({ rules = "both", tone = "default", className, children }: EyebrowProps) {
  const ruleColor = tone === "light" ? "bg-cream" : "bg-plum";

  return (
    <div className={clsx("eyebrow flex items-center gap-4 md:gap-5", className)}>
      {(rules === "left" || rules === "both") && (
        <span className={clsx("h-px w-8 md:w-16", ruleColor)} aria-hidden="true" />
      )}
      <span>{children}</span>
      {rules === "both" && (
        <span className={clsx("h-px w-8 md:w-16", ruleColor)} aria-hidden="true" />
      )}
    </div>
  );
}
