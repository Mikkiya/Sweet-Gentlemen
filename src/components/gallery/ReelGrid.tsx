import type { CSSProperties } from "react";
import { IconInstagram } from "@/components/icons";
import { galleryReels } from "@/content/gallery";

/**
 * Instagram's own player, framed so only the video shows. The player puts a 54px bar above
 * a 4:5 picture and its likes and comments below; the reel fills the middle 9:16 of that
 * picture. So it is laid out wider than the card (16/9 x 4/5 = 142.2%), centred, and moved
 * up by the bar. If Instagram changes its layout, these are the numbers to adjust.
 */
const playerClass =
  "absolute -top-[54px] left-1/2 h-[calc(100%+260px)] w-[142.2%] max-w-none -translate-x-1/2 border-0";

/** The reels in one row: five across on desktop, swiped sideways on smaller screens. */
export function ReelGrid() {
  return (
    <ul className="-mx-3 flex snap-x snap-mandatory scroll-px-3 gap-4 overflow-x-auto px-3 pb-4 text-center sm:-mx-8 sm:scroll-px-8 sm:px-8 xl:mx-auto xl:grid xl:max-w-[1240px] xl:grid-cols-5 xl:gap-5 xl:overflow-visible xl:px-0 xl:pb-0">
      {galleryReels.map(({ id, title }, index) => (
        <li
          key={id}
          style={{ "--i": index } as CSSProperties}
          className="reel w-[72vw] max-w-[270px] shrink-0 snap-start xl:w-auto"
        >
          <div className="reel-card bg-plum relative aspect-[9/16] overflow-clip rounded-xl">
            {/* Shows until the player has loaded */}
            <IconInstagram
              size={32}
              aria-hidden="true"
              className="absolute inset-0 m-auto text-white opacity-50"
            />
            <iframe
              src={`https://www.instagram.com/reel/${id}/embed/`}
              title={`Instagram video: ${title}`}
              loading="lazy"
              scrolling="no"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              className={playerClass}
            />
          </div>
          <a
            href={`https://www.instagram.com/reel/${id}/`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title}, view on Instagram`}
            className="mt-3 inline-flex items-center gap-2 py-1 no-underline"
          >
            {title}
            <IconInstagram size={16} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
