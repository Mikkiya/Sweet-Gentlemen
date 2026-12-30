"use client";

import { useEffect, useRef, type ReactNode } from "react";

const FALL_MS = 900;
const SWEEP_MS = 1300; // the sieve passing from left to right
const HEADROOM = 170; // how far above the words the powder starts
const MAX_GRAINS = 7000;
const COLOURS = ["#ffffff", "#ffffff", "#f6ece4", "#c9a57b"];

type Grain = { x: number; y: number; delay: number; drift: number; size: number; colour: string };

/** The page heading, sifted into place like cocoa over a tiramisu, once on load. */
export function DustedHeading({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const h1 = heading.current;
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!h1 || !surface || !ctx) return;

    let frame = 0;
    let cancelled = false;

    const show = () => {
      h1.style.animation = "none";
      h1.style.opacity = "1";
    };

    Promise.all([document.fonts.ready, introLifted()]).then(() => {
      // The CSS shows the words by itself after a few seconds; if that has already
      // happened (slow connection, reduced motion), leave them alone.
      if (cancelled || getComputedStyle(h1).opacity !== "0") return;

      const grains = sampleText(h1, surface);
      if (!grains.length) return show();
      h1.style.animation = "none";
      h1.style.opacity = "0";

      const ratio = surface.width / surface.clientWidth;
      const start = performance.now();
      const draw = (now: number) => {
        const elapsed = now - start;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, surface.clientWidth, surface.clientHeight);
        for (const grain of grains) {
          const t = Math.min(1, (elapsed - grain.delay) / FALL_MS);
          if (t <= 0) continue;
          ctx.globalAlpha = Math.min(1, t * 3);
          ctx.fillStyle = grain.colour;
          ctx.fillRect(
            grain.x + grain.drift * (1 - t) * (1 - t),
            grain.y - HEADROOM * (1 - t * t),
            grain.size,
            grain.size,
          );
        }
        if (elapsed < SWEEP_MS + FALL_MS + 150) {
          frame = requestAnimationFrame(draw);
        } else {
          show();
          surface.style.opacity = "0";
        }
      };
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      h1.style.animation = "";
      h1.style.opacity = "";
      surface.style.opacity = "";
    };
  }, []);

  return (
    <div className="relative">
      <h1 ref={heading} className={`dusted ${className ?? ""}`}>
        {children}
      </h1>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="pointer-events-none absolute left-[-20px] w-[calc(100%+40px)] transition-opacity duration-500"
        style={{ top: -HEADROOM, height: `calc(100% + ${HEADROOM + 20}px)` }}
      />
    </div>
  );
}

/** Resolves once the logo opening is out of the way, or at once if it isn't playing. */
function introLifted() {
  if (document.documentElement.dataset.intro !== "play") return Promise.resolve();
  return new Promise<void>((resolve) =>
    window.addEventListener("intro-lift", () => resolve(), { once: true }),
  );
}

/** Draws the heading exactly where the browser laid it out, then reads back its dots. */
function sampleText(h1: HTMLElement, surface: HTMLCanvasElement): Grain[] {
  const box = surface.getBoundingClientRect();
  const width = Math.ceil(box.width);
  const height = Math.ceil(box.height);
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  surface.width = width * ratio;
  surface.height = height * ratio;

  const sheet = document.createElement("canvas");
  sheet.width = width;
  sheet.height = height;
  const ctx = sheet.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const style = getComputedStyle(node.parentElement!);
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    for (const word of node.data.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const rect = range.getBoundingClientRect();
      const { fontBoundingBoxAscent } = ctx.measureText(word[0]);
      ctx.fillText(word[0], rect.left - box.left, rect.top - box.top + fontBoundingBoxAscent);
    }
  }

  const { data } = ctx.getImageData(0, 0, width, height);
  const dots: [number, number][] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3]! > 110) dots.push([x, y]);
    }
  }

  const keep = Math.min(1, MAX_GRAINS / dots.length);
  return dots
    .filter(() => Math.random() < keep)
    .map(([x, y]) => ({
      x,
      y,
      delay: (x / width) * SWEEP_MS * 0.7 + Math.random() * SWEEP_MS * 0.3,
      drift: (Math.random() - 0.5) * 50,
      size: 0.9 + Math.random() * 0.7,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)]!,
    }));
}
