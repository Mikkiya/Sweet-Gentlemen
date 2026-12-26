"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { dessertPictures, type DessertPicture } from "@/content/dessert-pictures";
import { productCategories } from "@/content/products";
import { LoopingVideo } from "./LoopingVideo";
import { PhotoSlot } from "./PhotoSlot";
import { SectionIntro } from "./SectionIntro";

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
// How much scrolling each dessert gets before the next one takes its place.
const STEP_SVH = 90;

/** The screen holds still while scrolling moves through the desserts one by one. */
export function HomeMenu() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = section.current;
      const pinned = el?.firstElementChild;
      if (!el || !pinned) return;
      const track = el.offsetHeight - pinned.clientHeight;
      const progress = -el.getBoundingClientRect().top / track;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(progress * count))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Tabbing to a hidden dessert scrolls to its step, so what has focus is on screen.
  function show(index: number) {
    const el = section.current;
    const pinned = el?.firstElementChild;
    if (!el || !pinned || index === active) return;
    const track = el.offsetHeight - pinned.clientHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (track * (index + 0.5)) / count });
  }

  return (
    <section
      id="menu"
      ref={section}
      className="bg-blush"
      style={{ height: `${100 + count * STEP_SVH}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col px-5 pt-20 pb-24 sm:px-8 lg:pt-28 lg:pb-16">
        <div className="[&>div]:mb-5">
          <SectionIntro
            eyebrow="The Sweet Collection"
            title={
              <>
                Handcrafted, made for <em>moments</em>
              </>
            }
          />
        </div>

        <ul className="relative mx-auto min-h-0 w-full max-w-[640px] flex-1">
          {slides.map((slide, index) => (
            <li
              key={slide.name}
              className={clsx(
                "absolute inset-0 transition-[opacity,translate,scale] ease-[var(--ease-out-soft)]",
                index === active && "opacity-100 delay-[400ms] duration-[900ms]",
                // Past desserts leave upwards; the ones to come wait below.
                index < active &&
                  "pointer-events-none -translate-y-10 scale-95 opacity-0 duration-[400ms]",
                index > active &&
                  "pointer-events-none translate-y-10 scale-95 opacity-0 duration-[400ms]",
              )}
            >
              <Link
                href={`/menu/${slide.slug}`}
                onFocus={() => show(index)}
                className="flex h-full flex-col text-center no-underline"
              >
                <PhotoSlot
                  src={slide.src}
                  tallSrc={slide.tallSrc}
                  alt={slide.alt}
                  className={clsx("min-h-0 w-full flex-1", slide.frame)}
                  imageClassName={slide.fit}
                  sizes="(min-width: 672px) 640px, 100vw"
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

        {/* Shows how far through the desserts you are */}
        <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
          {slides.map((slide, index) => (
            <span
              key={slide.name}
              className={clsx(
                "bg-plum h-1 rounded-full transition-[width,opacity] duration-500",
                index === active ? "w-8" : "w-3 opacity-25",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
