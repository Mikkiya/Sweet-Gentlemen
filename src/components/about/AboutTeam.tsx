import type { StaticImageData } from "next/image";
import founderWithClients from "../../../public/images/team/founder-with-clients.jpg";
import serversInGarden from "../../../public/images/team/servers-in-garden.jpg";
import teamInGarden from "../../../public/images/team/team-in-garden.jpg";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";

const portraitSizes = "(min-width: 768px) 290px, 50vw";

const photos: { src: StaticImageData; alt: string; className: string; sizes: string }[] = [
  {
    src: teamInGarden,
    alt: "Three Sweet Gentlemen servers in branded aprons, with the founder and a woman in a red dress",
    className: "col-span-2 aspect-[3/2] md:col-span-1",
    sizes: "(min-width: 768px) 650px, 100vw",
  },
  {
    src: founderWithClients,
    alt: "The founder talking with two clients at an evening event",
    className: "aspect-[2/3]",
    sizes: portraitSizes,
  },
  {
    src: serversInGarden,
    alt: "The founder standing with three servers, two of them carrying dessert trays",
    className: "aspect-[2/3]",
    sizes: portraitSizes,
  },
];

export function AboutTeam() {
  return (
    <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <SectionIntro
        animated
        eyebrow="The team"
        title={
          <>
            Served by <em>gentlemen</em>
          </>
        }
      />
      {/* The columns match the photos' shapes, so all three stand equally tall on desktop */}
      <Reveal
        variant="stagger"
        className="mx-auto grid max-w-[1240px] grid-cols-2 gap-3 md:grid-cols-[9fr_4fr_4fr] md:gap-5"
      >
        {photos.map((photo) => (
          <PhotoSlot key={photo.alt} {...photo} />
        ))}
      </Reveal>
    </section>
  );
}
