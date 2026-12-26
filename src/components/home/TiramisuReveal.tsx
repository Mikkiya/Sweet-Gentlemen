import type { ReactNode } from "react";
import { clsx } from "clsx";
import { ScrollScene } from "./ScrollScene";

// Top to bottom, as in the cup. Each layer runs a little under the one above it.
const slice = ["#4a2a1a", "#f8ecd9", "#b98650", "#f3e2c8", "#8a5a36"];

// Cocoa over cream: the lighter version for pages with many photos.
const topping = slice.slice(0, 2);

/** A slice of tiramisu whose layers slide apart, one by one, to uncover the photo. */
export function TiramisuReveal({
  light = false,
  className,
  children,
}: {
  light?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const layers = light ? topping : slice;
  return (
    <ScrollScene
      from={light ? 0.75 : 0.62}
      to={light ? 0.3 : 0.08}
      className={clsx("tiramisu relative overflow-hidden", className)}
    >
      {children}
      {layers.map((colour, index) => (
        <svg
          key={colour}
          aria-hidden="true"
          viewBox="0 0 100 30"
          preserveAspectRatio="none"
          className="tiramisu-layer"
          style={
            {
              "--i": index,
              "--side": index % 2 ? 1 : -1,
              "--last": layers.length - 1,
              top: `${(index * 100) / layers.length - 3}%`,
              height: `${100 / layers.length + 14}%`,
            } as React.CSSProperties
          }
        >
          <path
            fill={colour}
            d={
              index === 0
                ? "M0 0H100V30H0Z"
                : index % 2
                  ? "M0 4C12 1 22 6 36 4S62 1 76 4 92 6 100 3V30H0Z"
                  : "M0 3C16 6 26 2 42 4S70 6 82 3 94 2 100 4V30H0Z"
            }
          />
        </svg>
      ))}
    </ScrollScene>
  );
}
