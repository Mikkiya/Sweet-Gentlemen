import Link from "next/link";
import { PhotoSlot } from "./PhotoSlot";
import { ScrollScene } from "./ScrollScene";
import { SectionIntro } from "./SectionIntro";

// Add a `src` to each entry when the photographs arrive.
const tiles = [
  "The dessert tray",
  "A cup with the couple's names",
  "Serving at a wedding",
  "Tiramisu being scooped",
];

export function HomeGallery() {
  return (
    <section
      id="gallery"
      className="text-plum overflow-x-clip bg-white px-5 py-16 sm:px-8 lg:py-28"
    >
      <SectionIntro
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
        {tiles.map((alt) => (
          <PhotoSlot
            key={alt}
            alt={alt}
            className="aspect-[4/5]"
            sizes="(min-width: 768px) 25vw, 50vw"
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
