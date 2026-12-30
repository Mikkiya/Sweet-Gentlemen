"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type RevealProps = {
  as?: ElementType;
  /** "rise" moves the block, "stagger" moves its children in turn, "photo" settles its image,
      "motto" brings in the About page's motto word by word, "intro" a home section's heading,
      "side" a review card from its own side of the page */
  variant?: "rise" | "stagger" | "photo" | "motto" | "intro" | "side";
  className?: string;
  children: ReactNode;
};

/**
 * Plays a one-off entrance when the block scrolls into view. The server HTML is
 * fully visible: only blocks still below the screen are hidden, after mount, so
 * nothing disappears without JavaScript or with reduced motion.
 */
export function Reveal({ as: Tag = "div", variant = "rise", className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    el.dataset.state = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.state = "shown";
        observer.disconnect();
      },
      // The motto waits until it is well up the screen, so its whole entrance is seen
      { rootMargin: variant === "motto" ? "0px 0px -25% 0px" : "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [variant]);

  return (
    <Tag ref={ref} data-reveal={variant} className={className}>
      {children}
    </Tag>
  );
}
