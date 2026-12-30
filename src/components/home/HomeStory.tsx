import Link from "next/link";
import { founderStory } from "@/content/team";
import fillingCup from "../../../public/images/home/filling-cup.webp";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoSlot } from "./PhotoSlot";
import { TiramisuReveal } from "./TiramisuReveal";

export function HomeStory() {
  return (
    <section id="story" className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1040px] gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <TiramisuReveal>
          <PhotoSlot
            src={fillingCup}
            alt="A Sweet Gentlemen server spooning tiramisu into a cup from the dessert tray"
            className="aspect-[4/5] w-full [&_img]:object-[50%_75%]"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </TiramisuReveal>
        <Reveal variant="stagger" className="flex flex-col items-start gap-4">
          <p className="eyebrow">Our story</p>
          <h2 className="text-[length:var(--text-h2)] leading-[1.15]">{founderStory.heading}</h2>
          {founderStory.paragraphs.slice(1).map((paragraph) => (
            <p key={paragraph} className="text-cocoa">
              {paragraph}
            </p>
          ))}
          <Link href="/about" className="label border-b border-current py-3 no-underline">
            Read our story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
