"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Ties an animation to the scroll position: sets --p on itself, from 0 when its top
 * edge reaches `from` (a share of the screen height) to 1 when it reaches `to`.
 * The CSS treats a missing --p as finished, so without JavaScript or with reduced
 * motion everything simply sits in its final place.
 */
export function ScrollScene({
  as: Tag = "div",
  id,
  from,
  to,
  className,
  children,
}: {
  as?: ElementType;
  id?: string;
  from: number;
  to: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = el.getBoundingClientRect().top / window.innerHeight;
      const progress = Math.min(1, Math.max(0, (from - top) / (from - to)));
      el.style.setProperty("--p", progress.toFixed(4));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      el.style.removeProperty("--p");
    };
  }, [from, to]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
