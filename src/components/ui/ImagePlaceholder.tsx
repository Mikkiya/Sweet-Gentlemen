import { clsx } from "clsx";

type ImagePlaceholderProps = {
  ratio?: string;
  label: string;
  className?: string;
  tone?: "light" | "dark";
};

/**
 * Striped placeholder used until real photography is in place
 * (see DESIGN.md §2.5). Always carries real alt text via `label` so the
 * page remains meaningful to screen readers before photos land.
 */
export function ImagePlaceholder({
  ratio = "4/5",
  label,
  className,
  tone = "light",
}: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={clsx(
        "placeholder-texture flex items-end rounded-lg p-4",
        tone === "light" ? "bg-rose-200" : "bg-[#331f12]",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      <span className="micro bg-cream/75 rounded px-2.5 py-1.5 text-[#5A3A30]">{label}</span>
    </div>
  );
}
