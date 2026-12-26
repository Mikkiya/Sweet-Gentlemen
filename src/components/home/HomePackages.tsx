import Link from "next/link";
import { packages } from "@/content/packages";
import { SectionIntro } from "./SectionIntro";

export function HomePackages() {
  return (
    <section id="packages" className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <SectionIntro
        eyebrow="Packages"
        title={
          <>
            Made for your <em>event</em>
          </>
        }
      >
        Pick a package and tell us your date and guest count.
      </SectionIntro>
      <ul className="mx-auto max-w-[720px] border-t border-[var(--color-line)]">
        {packages.map((pkg) => (
          <li key={pkg.slug} className="border-b border-[var(--color-line)]">
            <Link
              href={`/packages#${pkg.slug}`}
              className="flex items-center justify-between gap-4 py-5 no-underline"
            >
              <span>
                <span className="block font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight">
                  {pkg.name}
                </span>
                <span className="text-cocoa mt-1 block text-[length:var(--text-small)]">
                  {pkg.guests}
                </span>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
