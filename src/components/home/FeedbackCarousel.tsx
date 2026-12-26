"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { clsx } from "clsx";

const arrowClass =
  "border-plum text-plum flex h-11 w-11 items-center justify-center rounded-full border disabled:opacity-30";

/** One card in the middle with its neighbours peeking in; swipe, arrows or dots. */
export function FeedbackCarousel({ labels, children }: { labels: string[]; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);

  function goTo(index: number) {
    const list = track.current;
    const slide = list?.children[index] as HTMLElement | undefined;
    if (!list || !slide) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: slide.offsetLeft - (list.clientWidth - slide.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  // Follows swipes as well as buttons: the card nearest the middle is the current one.
  function onScroll() {
    const list = track.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const distances = Array.from(list.children as HTMLCollectionOf<HTMLElement>, (slide) =>
      Math.abs(slide.offsetLeft + slide.clientWidth / 2 - middle),
    );
    const nearest = distances.indexOf(Math.min(...distances));
    setActive(nearest);
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Guest feedback">
      <ul
        ref={track}
        onScroll={onScroll}
        className="relative mx-auto flex max-w-[1040px] snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-[calc(50%-var(--slide)/2)] [--slide:min(80vw,340px)] md:[--slide:min(80vw,720px)] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, index) => (
          <li
            key={labels[index]}
            className={clsx(
              "bg-blush w-[var(--slide)] shrink-0 snap-center overflow-hidden rounded-2xl transition-opacity duration-300",
              index !== active && "opacity-40",
            )}
          >
            {slide}
          </li>
        ))}
      </ul>

      {slides.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous feedback"
            disabled={active === 0}
            onClick={() => goTo(active - 1)}
            className={arrowClass}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex">
            {labels.map((label, index) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className="flex h-11 w-6 items-center justify-center"
              >
                <span
                  className={clsx(
                    "border-plum h-2 w-2 rounded-full border",
                    index === active && "bg-plum",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next feedback"
            disabled={active === slides.length - 1}
            onClick={() => goTo(active + 1)}
            className={arrowClass}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
