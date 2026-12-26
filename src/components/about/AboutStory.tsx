import { PhotoSlot } from "@/components/home/PhotoSlot";
import { TiramisuReveal } from "@/components/home/TiramisuReveal";
import { founderStory } from "@/content/team";

export function AboutStory() {
  return (
    <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1040px] gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <TiramisuReveal>
          <PhotoSlot
            alt="Our dessert service at a celebration"
            className="aspect-[4/5] w-full"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </TiramisuReveal>
        <div className="flex flex-col gap-4">
          <h2 className="text-[length:var(--text-h2)] leading-[1.15]">{founderStory.heading}</h2>
          {founderStory.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-cocoa">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
