"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

/*
 * The Tiramisu Glass Tower builds itself tier by tier, its tops still bare cream. Then
 * cocoa is sifted over it, and each top turns brown where the powder really lands: every
 * grain uncovers a speck of the finished photo. It ends as that photo, so the canvas can
 * go and leave the picture beneath it.
 *
 * All pictures share one square frame (1000 x 1000); positions below are shares of it.
 */
const folder = "/images/home/tower";
const tiers = ["tier-4", "tier-3", "tier-2", "tier-1"]; // bottom first
const FRAME_COLOUR = "#feeedc";
const SIZE = 1000;

/** The cream top of each glass, as an ellipse: centre x, centre y, half width, half height */
const tops = [
  [0.5, 0.071, 0.112, 0.016],
  [0.399, 0.278, 0.104, 0.026],
  [0.606, 0.277, 0.104, 0.026],
  [0.299, 0.481, 0.105, 0.028],
  [0.503, 0.476, 0.099, 0.029],
  [0.703, 0.471, 0.102, 0.029],
  [0.391, 0.431, 0.109, 0.026],
  [0.594, 0.43, 0.094, 0.022],
  [0.191, 0.692, 0.106, 0.04],
  [0.399, 0.689, 0.104, 0.039],
  [0.603, 0.684, 0.101, 0.038],
  [0.807, 0.683, 0.104, 0.041],
  [0.285, 0.624, 0.101, 0.031],
  [0.489, 0.618, 0.101, 0.032],
  [0.686, 0.616, 0.097, 0.03],
] as const;

// Milliseconds
const TIER_GAP = 480;
const TIER_TIME = 850;
const SIFT_START = 2450;
const SIFT_TIME = 3000;
const SWEEPS = 3;
const FALL_TIME = 620;
const SETTLE_START = SIFT_START + SIFT_TIME + FALL_TIME - 250;
const SETTLE_TIME = 700;
const END = SETTLE_START + SETTLE_TIME;

const GRAINS = 2600;
const cocoa = ["#6b3417", "#7d3f1c", "#8f4a22", "#5a2b13"];

type Grain = {
  x: number;
  y: number;
  /** Where it leaves the sieve, relative to where it lands */
  drift: number;
  start: number;
  size: number;
  colour: string;
  landed: boolean;
};

function makeGrains(): Grain[] {
  const areas = tops.map(([, , rx, ry]) => rx * ry);
  const total = areas.reduce((sum, area) => sum + area, 0);
  return Array.from({ length: GRAINS }, () => {
    let pick = Math.random() * total;
    const index = areas.findIndex((area) => (pick -= area) <= 0);
    const [cx, cy, rx, ry] = tops[index] ?? tops[0];
    const angle = Math.random() * Math.PI * 2;
    const reach = Math.sqrt(Math.random());
    const x = cx + Math.cos(angle) * rx * reach;
    // The sieve passes back and forth, and a grain falls when it is overhead
    const sweep = Math.floor(Math.random() * SWEEPS);
    const along = sweep % 2 ? 1 - x : x;
    return {
      x,
      y: cy + Math.sin(angle) * ry * reach,
      drift: (Math.random() - 0.5) * 0.05,
      start:
        SIFT_START +
        ((sweep + along) / SWEEPS) * SIFT_TIME +
        (Math.random() - 0.5) * SIFT_TIME * 0.1,
      size: 0.0011 + Math.random() * 0.0017,
      colour: cocoa[Math.floor(Math.random() * cocoa.length)] ?? "#6b3417",
      landed: false,
    };
  });
}

/** A soft, uneven dab of powder */
function makeDab() {
  const dab = document.createElement("canvas");
  dab.width = dab.height = 32;
  const context = dab.getContext("2d");
  if (!context) return dab;
  for (let i = 0; i < 70; i++) {
    const angle = Math.random() * Math.PI * 2;
    const reach = Math.random() * 14;
    context.globalAlpha = 1 - reach / 18;
    context.fillRect(16 + Math.cos(angle) * reach, 16 + Math.sin(angle) * reach * 0.6, 3, 2);
  }
  return dab;
}

async function loadPicture(name: string) {
  const image = new Image();
  image.src = `${folder}/${name}.webp`;
  await image.decode();
  return image;
}

const loadPictures = () =>
  Promise.all([loadPicture("dusted"), ...tiers.map((name) => loadPicture(name))]);

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function TowerSifting({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pictures = useRef<ReturnType<typeof loadPictures>>(null);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!playing || !canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let cancelled = false;

    const play = ([dusted, ...layers]: HTMLImageElement[]) => {
      if (cancelled || !dusted) return;

      // Where cocoa has landed, then the finished photo cut to that shape
      const mask = document.createElement("canvas");
      const powder = document.createElement("canvas");
      mask.width = mask.height = powder.width = powder.height = SIZE;
      const maskContext = mask.getContext("2d");
      const powderContext = powder.getContext("2d");
      if (!maskContext || !powderContext) return;
      const dab = makeDab();
      const grains = makeGrains();
      let began = 0;

      const draw = (now: number) => {
        began ||= now;
        const time = now - began;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const width = Math.round(canvas.clientWidth * ratio);
        const height = Math.round(canvas.clientHeight * ratio);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        // Lines up with the photo beneath, which is fitted inside its frame
        const side = Math.min(width, height);
        const left = (width - side) / 2;
        const top = (height - side) / 2;

        context.globalAlpha = 1;
        context.imageSmoothingQuality = "high";
        context.fillStyle = FRAME_COLOUR;
        context.fillRect(0, 0, width, height);

        // Each tier is lowered into place as if by hand: quick at first, then very gently
        layers.forEach((layer, index) => {
          const progress = clamp((time - 250 - index * TIER_GAP) / TIER_TIME);
          if (!progress) return;
          const left01 = (1 - progress) ** 4;
          context.globalAlpha = clamp(progress * 3);
          context.drawImage(layer, left, top - left01 * side * 0.3, side, side);
        });
        context.globalAlpha = 1;

        if (time > SIFT_START - 200) {
          for (const grain of grains) {
            const fall = (time - grain.start) / FALL_TIME;
            if (fall >= 1 && !grain.landed) {
              grain.landed = true;
              const spread = 26 + grain.size * 4000;
              maskContext.drawImage(
                dab,
                grain.x * SIZE - spread / 2,
                grain.y * SIZE - spread / 2,
                spread,
                spread,
              );
            }
          }
          const settle = clamp((time - SETTLE_START) / SETTLE_TIME);
          powderContext.globalCompositeOperation = "copy";
          powderContext.drawImage(mask, 0, 0);
          powderContext.globalCompositeOperation = "source-in";
          powderContext.drawImage(dusted, 0, 0, SIZE, SIZE);
          context.drawImage(powder, left, top, side, side);
          context.globalAlpha = settle;
          context.drawImage(dusted, left, top, side, side);

          for (const grain of grains) {
            const fall = (time - grain.start) / FALL_TIME;
            if (fall <= 0 || fall >= 1) continue;
            const landing = top + grain.y * side;
            const size = Math.max(1, grain.size * side);
            // Falls from above the frame, gathering speed
            const y = -10 + (landing + 10) * (0.35 * fall + 0.65 * fall * fall);
            const x = left + (grain.x + grain.drift * (1 - fall)) * side;
            context.globalAlpha = 0.85;
            context.fillStyle = grain.colour;
            context.fillRect(x, y, size, size * 1.7);
          }
          context.globalAlpha = 1;
        }

        if (time < END) frame = requestAnimationFrame(draw);
        else setShowing(false);
      };

      setShowing(true);
      frame = requestAnimationFrame(draw);
    };

    pictures.current ??= loadPictures();
    pictures.current.then(play).catch(() => {
      pictures.current = null; // the photo simply stays; try again next time
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      setShowing(false);
    };
  }, [playing]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={clsx(
        "absolute inset-0 h-full w-full transition-opacity duration-300",
        !showing && "opacity-0",
      )}
    />
  );
}
