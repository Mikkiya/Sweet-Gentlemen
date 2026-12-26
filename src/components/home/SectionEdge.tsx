import type { ReactNode } from "react";
import { clsx } from "clsx";
import { ScrollScene } from "./ScrollScene";

const edges = {
  /** A low wave of cream, with a fainter one behind it */
  cream: ["edge-cream-back", "edge-cream-front"].map((layer) => (
    <svg key={layer} viewBox="0 0 1200 100" preserveAspectRatio="none" className={layer}>
      <path
        fill="currentColor"
        d="M0 100V60C80 20 170 5 270 40S480 120 600 60C680 20 770 5 870 40S1080 120 1200 60V100Z"
      />
    </svg>
  )),
  /** A line of melted chocolate drizzled across the join; it stays once drawn */
  drizzle: [
    {
      box: "0 0 400 80",
      only: "lg:hidden",
      line: "M-10 40C50 22 90 24 150 40S270 58 320 46S380 34 410 36",
    },
    {
      box: "0 0 1400 80",
      only: "max-lg:hidden",
      line: "M-10 40C160 14 300 18 480 40S820 66 1000 46S1280 22 1410 36",
    },
  ].map(({ box, only, line }) => (
    <svg key={box} viewBox={box} className={clsx("edge-drizzle", only)}>
      <path d={line} pathLength={1} />
    </svg>
  )),
  /** The scalloped rim of a paper doily */
  doily: <div className="edge-doily" />,
  /** Cocoa sifting down onto the section */
  dust: (
    <svg className="edge-dust">
      <linearGradient id="cocoa-depth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopOpacity="0.2" />
        <stop offset="1" stopOpacity="1" />
      </linearGradient>
      {/* Fine noise, kept only where the gradient is deep enough: powder that thickens downwards */}
      <filter
        id="cocoa-powder"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="noise" />
        <feComposite
          in="SourceAlpha"
          in2="noise"
          operator="arithmetic"
          k2="3.5"
          k3="5"
          k4="-4.6"
          result="powder"
        />
        <feFlood floodColor="currentColor" />
        <feComposite operator="in" in2="powder" />
      </filter>
      <rect width="100%" height="100%" fill="url(#cocoa-depth)" filter="url(#cocoa-powder)" />
    </svg>
  ),
  /** The shallow curve of a plate */
  plate: (
    <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="edge-plate">
      <path fill="currentColor" d="M0 100Q600 -100 1200 100Z" />
    </svg>
  ),
};

/**
 * Softens the join between two sections. Goes just before the lower one, takes up no
 * room, and has gone flat by the time that section is a third of the way from the top.
 * Set the colour of the lower section with a text colour class.
 */
export function SectionEdge({ kind, className }: { kind: keyof typeof edges; className: string }) {
  return (
    <ScrollScene from={1} to={0.35} className={clsx("edge relative z-10 h-0", className)}>
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-x-0 -bottom-0.5 h-14 lg:h-16",
          kind !== "drizzle" && "overflow-hidden",
        )}
      >
        {edges[kind]}
      </div>
    </ScrollScene>
  );
}

/** The section arrives as a slightly narrower, rounded card and opens to full width. */
export function Unfold({ className, children }: { className: string; children: ReactNode }) {
  return (
    <ScrollScene from={1} to={0.35} className={clsx("unfold", className)}>
      {children}
    </ScrollScene>
  );
}
