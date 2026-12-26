import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import Link from "next/link";
import { eventTypes } from "@/content/events";
import photo from "../../../public/images/home/labelled-cup-tray.jpg";

/** Home page: the occasions as a tappable list beside one real photograph. */
export function HomeOccasions() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
      <Reveal
        variant="photo"
        className="group/photo relative aspect-[4/3] overflow-hidden rounded-[10px] lg:col-span-5 lg:aspect-auto"
      >
        <Image
          src={photo}
          alt="A gloved server holds a labelled tiramisu cup above the Sweet Gentlemen tray"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_30%] transition-transform duration-700 group-hover/photo:scale-[1.04]"
        />
      </Reveal>
      <Reveal
        as="ul"
        variant="stagger"
        className="flex flex-col border-t border-[var(--color-line)] lg:col-span-7"
      >
        {eventTypes.map((event) => (
          <li key={event.slug} className="border-b border-[var(--color-line)]">
            <Link
              href={`/events/${event.slug}`}
              className="group hover:bg-plum/5 active:bg-plum/10 -mx-2 flex min-h-[64px] items-center justify-between gap-4 rounded-md px-2 py-3 no-underline transition-colors duration-200"
            >
              <span className="flex flex-col gap-0.5">
                <span className="font-[family-name:var(--font-display)] text-[length:var(--text-h3)] leading-tight">
                  {event.name}
                </span>
                <span className="text-cocoa text-[length:var(--text-small)] leading-[1.4]">
                  {event.heroHeadline}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
