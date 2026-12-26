import { Reveal } from "@/components/ui/Reveal";
import Image, { type StaticImageData } from "next/image";
import trayCloseUp from "../../../public/images/home/tray-close-up.jpg";
import namedCup from "../../../public/images/home/named-cup.jpg";
import cupHandoff from "../../../public/images/home/cup-handoff.jpg";
import scooping from "../../../public/images/home/scooping-tiramisu.jpg";

type Tile = { src: StaticImageData; alt: string; className: string; position?: string };

// Desktop: two tall portraits, then two squares stacked. Mobile: a 2-by-2 grid.
const tiles: Tile[] = [
  {
    src: trayCloseUp,
    alt: "The white Sweet Gentlemen tray: trays of cocoa-dusted tiramisu and a stack of kraft cups",
    className: "aspect-[4/5] sm:col-span-5 sm:row-span-2 sm:aspect-auto",
  },
  {
    src: namedCup,
    alt: "A gloved hand holds up a tiramisu cup labelled with the engaged couple's names",
    className: "aspect-[4/5] sm:col-span-4 sm:row-span-2 sm:aspect-auto",
  },
  {
    src: cupHandoff,
    alt: "A groom takes a cup of tiramisu from a gloved server, the bride's rose garland behind him",
    className: "aspect-square sm:col-span-3 sm:aspect-auto",
    position: "object-[50%_55%]",
  },
  {
    src: scooping,
    alt: "Tiramisu scooped with a gold spoon into a cup on the tray",
    className: "aspect-square sm:col-span-3 sm:aspect-auto",
    position: "object-[50%_45%]",
  },
];

export function GalleryMosaic() {
  return (
    <Reveal
      variant="stagger"
      className="grid grid-cols-2 gap-2.5 sm:grid-cols-12 sm:[grid-template-rows:repeat(2,minmax(0,220px))] sm:gap-4"
    >
      {tiles.map((tile) => (
        <div
          key={tile.alt}
          className={`group relative overflow-hidden rounded-[10px] ${tile.className}`}
        >
          <Image
            src={tile.src}
            alt={tile.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 640px) 40vw, 50vw"
            className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${tile.position ?? ""}`}
          />
        </div>
      ))}
    </Reveal>
  );
}
