import kitchenPoster from "../../../public/images/home/kitchen-poster.jpg";
import { InViewVideo } from "@/components/home/InViewVideo";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";

export function AboutKitchen() {
  return (
    <section className="text-plum bg-white px-5 py-16 sm:px-8 lg:py-28">
      <SectionIntro
        animated
        eyebrow="Behind the scenes"
        title={
          <>
            In the <em>kitchen</em>
          </>
        }
      >
        Made by hand and never rushed, no matter how many guests are waiting.
      </SectionIntro>
      <Reveal>
        <PhotoSlot
          src={kitchenPoster}
          alt="Tiramisu being made by hand, from dipping the savoiardi to dusting the cocoa"
          className="mx-auto aspect-[9/16] w-full max-w-[400px]"
          sizes="(min-width: 440px) 400px, 100vw"
        >
          <InViewVideo src="/videos/kitchen.mp4" />
        </PhotoSlot>
      </Reveal>
    </section>
  );
}
