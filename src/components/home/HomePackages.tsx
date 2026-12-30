import Link from "next/link";
import { packages } from "@/content/packages";
import { ScrollScene } from "./ScrollScene";
import { SectionIntro } from "./SectionIntro";

const listClass = "mx-auto max-w-[720px] border-t border-[var(--color-line)]";

/** `animated` lays the packages out one by one while scrolling; used on the home page only. */
export function HomePackages({ animated = false }: { animated?: boolean }) {
  const rows = packages.map((pkg, index) => (
    <li
      key={pkg.slug}
      className="package-row relative"
      style={{ "--i": index } as React.CSSProperties}
    >
      <Link
        href={`/packages#${pkg.slug}`}
        className="flex items-center justify-between gap-4 py-5 no-underline"
      >
        <span className="package-name">
          <span className="block font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight">
            {pkg.name}
          </span>
          <span className="text-cocoa mt-1 block text-[length:var(--text-small)]">
            {pkg.guests}
          </span>
        </span>
        <span aria-hidden="true" className="package-arrow">
          →
        </span>
      </Link>
      <span
        aria-hidden="true"
        className="package-line absolute inset-x-0 bottom-0 h-px bg-[var(--color-line)]"
      />
    </li>
  ));

  return (
    <section id="packages" className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <SectionIntro
        animated={animated}
        eyebrow="Packages"
        title={
          <>
            Made for your <em>event</em>
          </>
        }
      >
        Pick a package and tell us your date and guest count.
      </SectionIntro>
      {animated ? (
        <ScrollScene as="ul" from={0.9} to={0.3} className={listClass}>
          {rows}
        </ScrollScene>
      ) : (
        <ul className={listClass}>{rows}</ul>
      )}
    </section>
  );
}
