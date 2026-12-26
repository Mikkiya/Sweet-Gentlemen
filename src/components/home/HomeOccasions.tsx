import Image from "next/image";
import Link from "next/link";
import { eventTypes } from "@/content/events";
import apron from "../../../public/images/home/apron-logo.jpg";
import { ScrollScene } from "./ScrollScene";
import { SectionIntro } from "./SectionIntro";

/**
 * The screen holds still on a clear photo; scrolling on softens it and brings in the
 * occasions on top. The timing is in globals.css, under .unveil.
 */
export function HomeOccasions() {
  return (
    <ScrollScene as="section" id="occasions" from={0} to={-1} className="unveil bg-plum text-white">
      <div className="sticky top-0 isolate flex min-h-svh flex-col justify-center overflow-hidden px-5 pt-20 pb-16 sm:px-8">
        <div aria-hidden="true" className="absolute inset-0">
          {/* Shorter than the screen on phones, so the whole logo fits across */}
          <div className="unveil-photo absolute inset-x-0 top-12 h-[74svh] sm:top-0 sm:h-full">
            <Image
              src={apron}
              alt=""
              fill
              sizes="(min-width: 640px) 100vw, 115svh"
              className="object-cover object-[54%_50%]"
            />
            <div className="from-plum absolute inset-x-0 top-0 h-1/5 bg-linear-to-b to-transparent" />
            <div className="from-plum absolute inset-x-0 -bottom-px h-1/3 bg-linear-to-t to-transparent sm:hidden" />
          </div>
          <div className="unveil-shade bg-plum absolute inset-0" />
        </div>

        <div className="unveil-content relative">
          <SectionIntro
            eyebrow="For every occasion"
            title={
              <>
                Wherever you <em>celebrate</em>
              </>
            }
          />
          {/* The names light up one after another, like candles, and stay lit. */}
          <ul className="candles flex flex-col items-center gap-2 text-center">
            {eventTypes.map((event, index) => (
              <li key={event.slug} style={{ "--i": index } as React.CSSProperties}>
                <Link
                  href={`/events/${event.slug}`}
                  className="inline-flex min-h-11 items-center px-4 font-[family-name:var(--font-display)] text-[length:var(--text-h3)] no-underline"
                >
                  {event.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* The scrolling distance the photo is held for */}
      <div className="motion-safe:h-[125svh]" />
    </ScrollScene>
  );
}
