import Link from "next/link";
import scooping from "../../../public/images/home/feedback-background.jpg";
import coupleCup from "../../../public/images/home/gallery-couple-cup.jpg";
import tray from "../../../public/images/home/gallery-tray.jpg";
import wedding from "../../../public/images/home/gallery-wedding.jpg";
import { PhotoSlot } from "./PhotoSlot";
import { ScrollScene } from "./ScrollScene";
import { SectionIntro } from "./SectionIntro";

const tiles = [
  { src: tray, alt: "The white Sweet Gentlemen dessert tray, held in black gloves" },
  { src: coupleCup, alt: "A dessert cup labelled with the couple's names" },
  { src: wedding, alt: "A server handing dessert to a bride and groom by the water" },
  { src: scooping, alt: "A server scooping tiramisu into a cup" },
];

export function HomeGallery() {
  return (
    <section
      id="gallery"
      className="text-plum overflow-x-clip bg-white px-5 py-16 sm:px-8 lg:py-28"
    >
      <SectionIntro
        animated
        eyebrow="Gallery"
        title={
          <>
            Sweet <em>moments</em>
          </>
        }
      />
      {/* The photos start as one pile and are served out to their places. */}
      <ScrollScene
        from={0.8}
        to={0.25}
        className="served mx-auto grid max-w-[1040px] grid-cols-2 gap-3 md:grid-cols-4"
      >
        {tiles.map(({ src, alt }) => (
          <PhotoSlot
            key={alt}
            src={src}
            alt={alt}
            className="aspect-[4/5]"
            sizes="(min-width: 768px) 480px, 95vw"
          />
        ))}
      </ScrollScene>
      <p className="mt-8 text-center">
        <Link
          href="/gallery"
          className="label inline-block border-b border-current py-3 no-underline"
        >
          See the full gallery
        </Link>
      </p>
    </section>
  );
}
