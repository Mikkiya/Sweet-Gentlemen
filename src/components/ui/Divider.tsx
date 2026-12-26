import { clsx } from "clsx";

export function Divider({
  tone = "default",
  className,
}: {
  tone?: "default" | "light";
  className?: string;
}) {
  return (
    <hr
      className={clsx(
        "h-px border-0",
        tone === "light" ? "bg-[var(--color-line-dark)]" : "bg-[var(--color-line)]",
        className,
      )}
    />
  );
}
