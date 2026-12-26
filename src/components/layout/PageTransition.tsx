"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/** How long the old page may wait, held still, for the next one before we give up */
const PATIENCE_MS = 800;

/**
 * Lets the next page rise softly over the current one when an internal link is followed.
 * The motion itself is in globals.css. Older browsers, reduced motion and slow pages
 * simply get the normal, instant change.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const pageReady = useRef<(() => void) | null>(null);

  // Runs once the new page is in place and scrolled to the top
  useEffect(() => {
    pageReady.current?.();
    pageReady.current = null;
  }, [pathname]);

  useEffect(() => {
    if (!("startViewTransition" in document)) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || reducedMotion.matches) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || !link.href || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;
      const url = new URL(link.href);
      const isPage = url.origin === location.origin && !/\.\w+$/.test(url.pathname);
      if (!isPage || url.pathname === location.pathname) return;

      // Next's own Link sees this and leaves the navigation to us
      event.preventDefault();
      pageReady.current?.();

      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const timer = setTimeout(() => {
              transition.skipTransition();
              resolve();
            }, PATIENCE_MS);
            pageReady.current = () => {
              clearTimeout(timer);
              resolve();
            };
            router.push(url.pathname + url.search + url.hash);
          }),
      );
      transition.ready.catch(() => {}); // rejects when skipped, which is fine
    };

    window.addEventListener("click", onClick, { capture: true });
    return () => window.removeEventListener("click", onClick, { capture: true });
  }, [router]);

  return null;
}
