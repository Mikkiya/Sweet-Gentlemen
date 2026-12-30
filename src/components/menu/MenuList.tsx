import type { ReactNode } from "react";
import { clsx } from "clsx";
import { ScrollScene } from "@/components/home/ScrollScene";

export type MenuItem = { name: string; note?: string; recommended?: boolean };

/**
 * Rows on a menu card: the name, then what is in it. They fold down one after another
 * as the list scrolls up. `compact` is for long lists of short names.
 */
export function MenuList({
  items,
  compact = false,
  className,
}: {
  items: MenuItem[];
  compact?: boolean;
  className?: string;
}) {
  return (
    <ScrollScene as="ul" from={0.92} to={0.45} className={clsx("menu-list", className)}>
      {items.map(({ name, note, recommended }, index) => (
        <li
          key={name}
          className={clsx(
            "border-t border-current/20",
            compact
              ? "flex flex-wrap items-baseline justify-between gap-x-4 py-3"
              : "py-5 md:grid md:grid-cols-[270px_1fr] md:items-baseline md:gap-6",
          )}
          style={{ "--i": index, "--rows": items.length } as React.CSSProperties}
        >
          <MenuName compact={compact}>
            {name}
            {recommended && (
              <span className="mt-1 block font-[family-name:var(--font-label)] text-[13px] tracking-wide">
                ★ Recommended
              </span>
            )}
          </MenuName>
          {note && (
            <p
              className={clsx("menu-note", compact ? "text-lg" : "mt-1.5 text-[1.1875rem] md:mt-0")}
            >
              {note}
            </p>
          )}
        </li>
      ))}
    </ScrollScene>
  );
}

function MenuName({ compact, children }: { compact: boolean; children: ReactNode }) {
  return compact ? (
    <span className="text-xl leading-snug">{children}</span>
  ) : (
    <h3 className="text-2xl leading-tight">{children}</h3>
  );
}
