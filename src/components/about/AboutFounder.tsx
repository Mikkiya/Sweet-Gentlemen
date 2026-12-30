import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/content/team";

export function AboutFounder() {
  return (
    <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
      <SectionIntro
        animated
        eyebrow="Meet the founder"
        title={
          <>
            At your <em>service</em>
          </>
        }
      />
      <ul className="mx-auto flex max-w-[1040px] flex-wrap justify-center gap-8">
        {teamMembers.map((member) => (
          <Reveal
            as="li"
            variant="photo"
            key={member.name}
            className="w-full max-w-[300px] text-center"
          >
            <PhotoSlot
              tone="dark"
              src={member.image}
              alt={member.imageAlt}
              className="aspect-[3/4] w-full"
              imageClassName="object-cover object-top"
              sizes="300px"
            />
            <h3 className="mt-4 text-center! text-[length:var(--text-h3)] leading-tight">
              {member.name}
            </h3>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
