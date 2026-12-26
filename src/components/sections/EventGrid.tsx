import Link from "next/link";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { eventTypes } from "@/content/events";

export function EventGrid() {
  return (
    <div className="flex snap-x gap-5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
      {eventTypes.map((event) => (
        <Link
          key={event.slug}
          href={`/events/${event.slug}`}
          className="flex w-[78%] shrink-0 snap-start flex-col gap-5 no-underline sm:w-auto"
        >
          <ImagePlaceholder ratio="3/4" label={event.imageAlt} className="rounded-[10px]" />
          <div className="flex flex-col gap-2">
            <h3 className="text-[length:var(--text-h3)]">{event.name}</h3>
            <p className="text-cocoa">{event.heroHeadline}</p>
            <span className="label mt-1.5">Discover →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
