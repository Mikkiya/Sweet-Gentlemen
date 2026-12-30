import { clsx } from "clsx";
import { ScrollScene } from "@/components/home/ScrollScene";

/** Where each drip hangs (% across), its full length and width, and whether phones show it */
const drips = [
  { x: 3, length: 58, width: 46, phone: true },
  { x: 14, length: 30, width: 38, phone: false },
  { x: 24, length: 74, width: 54, phone: false },
  { x: 37, length: 36, width: 42, phone: true },
  { x: 56, length: 26, width: 38, phone: false },
  { x: 66, length: 48, width: 46, phone: true },
  { x: 76, length: 80, width: 56, phone: false },
  { x: 86, length: 40, width: 42, phone: true },
];

/** A rounded drip `end` units long, flaring where it meets the section above */
const dripPath = (end: number) =>
  `M0 0H60C46 1 39 6 39 16V${end - 9}A9 9 0 0 1 21 ${end - 9}V16C21 6 14 1 0 0Z`;

/**
 * The colour of the section above runs down over this one, drip by drip, as it scrolls
 * into view. Goes inside a `relative` section; `flip` mirrors it so joins don't repeat.
 */
export function Drips({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <ScrollScene
      from={0.95}
      to={0.4}
      className={clsx("drips pointer-events-none absolute inset-x-0 -top-px h-0", className)}
    >
      {drips.map(({ x, length, width, phone }, index) => (
        <svg
          key={x}
          aria-hidden="true"
          viewBox={`0 0 60 ${(60 * length) / width}`}
          className={clsx("drip absolute top-0", !phone && "max-md:hidden")}
          style={
            {
              "--i": (index * 5) % drips.length,
              [flip ? "right" : "left"]: `${x}%`,
              width,
              height: length,
            } as React.CSSProperties
          }
        >
          <path fill="currentColor" d={dripPath((60 * length) / width)} />
        </svg>
      ))}
    </ScrollScene>
  );
}
