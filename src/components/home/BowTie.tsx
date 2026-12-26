import { ScrollScene } from "./ScrollScene";

/** A ribbon that runs in from the side of the screen and ties itself into a bow tie. */
export function BowTie() {
  return (
    <ScrollScene from={0.95} to={0.4} className="bow-tie mx-auto mb-10 w-28 lg:w-36">
      <svg
        viewBox="30 10 180 90"
        fill="none"
        aria-hidden="true"
        className="block w-full overflow-visible"
      >
        <path
          pathLength={100}
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
          d="M-600 55H104C107 55 109 53 110 50C90 40 62 14 46 18C36 21 36 89 46 92C62 96 90 70 110 60C111 64 114 66 120 66C128 66 131 62 131 55C131 48 128 44 120 44C112 44 109 48 109 55C109 62 112 66 120 66C126 66 129 64 130 60C150 70 178 96 194 92C204 89 204 21 194 18C178 14 150 40 130 50C131 53 133 55 136 55H840"
        />
      </svg>
    </ScrollScene>
  );
}
