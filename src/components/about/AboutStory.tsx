import founderWithServers from "../../../public/images/team/founder-with-servers.jpg";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { founderStory } from "@/content/team";

export function AboutStory() {
  return (
    <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1040px] gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <PhotoSlot
          src={founderWithServers}
          alt="The founder with two servers carrying Sweet Gentlemen dessert trays at an evening celebration"
          className="aspect-[4/5] w-full"
          imageClassName="object-cover object-bottom"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <Reveal variant="stagger" className="flex flex-col gap-4">
          <h2 className="text-[length:var(--text-h2)] leading-[1.15] max-md:text-center">
            {founderStory.heading}
          </h2>
          {founderStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-cocoa">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
