"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { dessertPictures, type DessertPicture } from "@/content/dessert-pictures";
import { productCategories } from "@/content/products";
import { LoopingVideo } from "./LoopingVideo";
import { PhotoSlot } from "./PhotoSlot";
import { SectionIntro } from "./SectionIntro";
import { TowerSifting } from "./TowerSifting";

type Slide = DessertPicture & {
  name: string;
  slug: string;
  video?: string;
  videoInset?: string;
  /** The video fills the frame, cropped the same way as its photo */
  videoFills?: boolean;
  /** The video has room around the photo for things to fall in from outside it */
  videoStage?: boolean;
  /** With `videoStage`: the photo's width in its frame, times video width over photo width */
  stageWidth?: string;
  /** For a picture with an upright phone version */
  tallVideo?: string;
  tallStageWidth?: string;
  /** The glass tower builds itself and is dusted with cocoa */
  sifting?: boolean;
};

const pictures: Record<string, (DessertPicture & Partial<Slide>)[]> = {
  tiramisu: [{ video: "/videos/tiramisu.mp4", videoFills: true, ...dessertPictures.tiramisu }],
  cheesecake: [
    {
      video: "/videos/cheesecake.mp4",
      videoStage: true,
      stageWidth: "w-[min(125.95cqw,412.5cqh)]",
      tallVideo: "/videos/cheesecake-tall.mp4",
      tallStageWidth: "w-[min(131.25cqw,93.33cqh)]",
      ...dessertPictures.cheesecake,
    },
  ],
  "brownies-and-strawberry": [
    {
      video: "/videos/brownies-drop.mp4",
      videoStage: true,
      stageWidth: "w-[min(117.19cqw,175.78cqh)]",
      videoInset: "inset-6 lg:inset-8",
      ...dessertPictures.brownies,
    },
  ],
  "tiramisu-glass-tower": [{ sifting: true, ...dessertPictures.glassTower }],
  // One page on the menu, but a picture each, so they take a turn each here
  "kulfi-and-popsicles": [
    { name: "Kulfi", video: "/videos/kulfi.mp4", ...dessertPictures.kulfi },
    { name: "Popsicles", video: "/videos/popsicle.mp4", ...dessertPictures.popsicles },
  ],
};

const slides: Slide[] = productCategories.flatMap(({ slug, name }) =>
  (pictures[slug] ?? [{ alt: name }]).map((picture) => ({ slug, name, ...picture })),
);
const count = slides.length;

// Phones swipe, so the arrows are only for wider screens.
const arrowClass =
  "text-plum hidden h-11 w-11 items-center justify-center transition-opacity disabled:opacity-25 sm:flex";

/** One dessert in the middle with its neighbours peeking in; swipe, arrows or lines. */
export function HomeMenu() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // Where the buttons are sliding to, until it gets there, so quick taps add up.
  const target = useRef<number | null>(null);

  function goTo(index: number) {
    const list = track.current;
    const slide = list?.children[index] as HTMLElement | undefined;
    if (!list || !slide) return;
    target.current = index;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: slide.offsetLeft - (list.clientWidth - slide.clientWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  function step(by: number) {
    goTo((target.current ?? active) + by);
  }

  function clearTarget() {
    target.current = null;
  }

  // Follows swipes as well as buttons: the dessert nearest the middle is the current one.
  function onScroll() {
    const list = track.current;
    if (!list) return;
    const middle = list.scrollLeft + list.clientWidth / 2;
    const distances = Array.from(list.children as HTMLCollectionOf<HTMLElement>, (slide) =>
      Math.abs(slide.offsetLeft + slide.clientWidth / 2 - middle),
    );
    const nearest = distances.indexOf(Math.min(...distances));
    if (nearest === target.current) clearTarget();
    setActive(nearest);
  }

  return (
    <section id="menu" className="bg-blush py-20 lg:py-28">
      <div className="px-5 sm:px-8">
        <SectionIntro
          animated
          eyebrow="The Sweet Collection"
          title={
            <>
              Handcrafted, made for <em>moments</em>
            </>
          }
        />
      </div>

      <div role="group" aria-roledescription="carousel" aria-label="Our desserts">
        <ul
          ref={track}
          onScroll={onScroll}
          onPointerDown={clearTarget}
          onWheel={clearTarget}
          className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-[calc(50%-var(--slide)/2)] py-1 [--slide:min(80vw,640px)] sm:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <li
              key={slide.name}
              className={clsx(
                "w-[var(--slide)] shrink-0 snap-center transition-opacity duration-500",
                index !== active && "opacity-50",
              )}
            >
              <Link href={`/menu/${slide.slug}`} className="block text-center no-underline">
                <PhotoSlot
                  src={slide.src}
                  tallSrc={slide.tallSrc}
                  alt={slide.alt}
                  className={clsx("aspect-[4/5] w-full rounded-2xl sm:aspect-[4/3]", slide.frame)}
                  imageClassName={slide.fit}
                  sizes="(min-width: 800px) 640px, 80vw"
                >
                  {slide.video && (
                    <LoopingVideo
                      src={slide.video}
                      playing={index === active}
                      inset={slide.videoInset}
                      stage={slide.videoStage ? slide.frame : undefined}
                      stageWidth={slide.stageWidth}
                      className={slide.tallVideo && "max-sm:hidden"}
                      fill={slide.videoFills ? slide.fit : undefined}
                    />
                  )}
                  {slide.sifting && <TowerSifting playing={index === active} />}
                  {slide.tallVideo && (
                    <LoopingVideo
                      src={slide.tallVideo}
                      playing={index === active}
                      stage={slide.frame}
                      stageWidth={slide.tallStageWidth}
                      className="sm:hidden"
                    />
                  )}
                </PhotoSlot>
                <h3 className="mt-4 text-[length:var(--text-h2)] leading-tight">{slide.name}</h3>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous dessert"
            disabled={active === 0}
            onClick={() => step(-1)}
            className={arrowClass}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex">
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                aria-label={`Show ${slide.name}`}
                aria-current={index === active}
                onClick={() => goTo(index)}
                className="flex h-11 min-w-6 items-center justify-center px-1"
              >
                <span
                  className={clsx(
                    "bg-plum h-0.5 rounded-full transition-[width,opacity] duration-500",
                    index === active ? "w-8" : "w-4 opacity-25",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next dessert"
            disabled={active === count - 1}
            onClick={() => step(1)}
            className={arrowClass}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
