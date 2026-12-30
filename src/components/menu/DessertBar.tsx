"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

/**
 * Links to each dessert that stay under the header while the menu scrolls by, with a
 * line that slides to the dessert being read. Scrolls sideways on phones.
 */
export function DessertBar({ links }: { links: { label: string; id: string }[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<string>();
  const [line, setLine] = useState({ left: 0, width: 0 });

  useEffect(() => {
    // Watches a thin strip a little above the middle of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-44% 0px -55% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>("[aria-current]");
    if (!ul || !link) return;
    const place = () => setLine({ left: link.offsetLeft, width: link.offsetWidth });
    place();
    ul.scrollTo({
      left: link.offsetLeft - (ul.clientWidth - link.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    // The links move when the fonts arrive or the screen turns
    const resize = new ResizeObserver(place);
    resize.observe(ul);
    resize.observe(link);
    return () => resize.disconnect();
  }, [active]);

  return (
    <nav aria-label="Desserts" className="bg-plum sticky top-16 z-30 text-white">
      <ul
        ref={list}
        className="relative mx-auto flex w-fit max-w-full [scrollbar-width:none] gap-6 overflow-x-auto px-5 sm:gap-9 [&::-webkit-scrollbar]:hidden"
      >
        {links.map(({ label, id }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={id === active ? "true" : undefined}
              className={clsx(
                "flex min-h-13 items-center text-[1.1875rem] whitespace-nowrap no-underline transition-colors duration-300",
                id === active ? "text-white!" : "text-mist! hover:text-white!",
              )}
            >
              {label}
            </a>
          </li>
        ))}
        <li
          aria-hidden="true"
          className="bg-kraft absolute bottom-1.5 left-0 h-0.5 transition-[translate,width] duration-500 ease-[var(--ease-out-soft)]"
          style={{ width: line.width, translate: `${line.left}px 0` }}
        />
      </ul>
    </nav>
  );
}
