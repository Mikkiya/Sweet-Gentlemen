import { founderStory } from "@/content/team";
import heroTray from "../../../public/images/hero-tray.jpg";
import { DustedHeading } from "./DustedHeading";
import { PhotoSlot } from "./PhotoSlot";

export function HomeHero() {
  return (
    <section className="bg-plum flex min-h-svh flex-col text-white lg:grid lg:grid-cols-12">
      {/* Photo above the words on phones, beside them on desktop, so nothing covers the logo on the tray. */}
      <div className="relative h-[52svh] min-h-[320px] shrink-0 lg:order-2 lg:col-span-7 lg:h-auto">
        <PhotoSlot
          src={heroTray}
          alt="A Sweet Gentlemen server in black gloves holding the white dessert tray"
          className="absolute! inset-0"
          sizes="(min-width: 1024px) 90vw, 180vw"
          priority
        />
        {/* Keeps the white header readable over the bright parts of the photo */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="from-plum absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t to-transparent lg:hidden" />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5 pt-6 pb-10 text-center lg:col-span-5 lg:items-start lg:px-10 lg:pt-24 lg:text-left xl:px-16">
        <p className="eyebrow">Dessert catering in Sri Lanka</p>
        <DustedHeading className="max-w-[14ch] text-[length:var(--text-display-lg)] leading-[1.1]">
          Desserts, served by <em>gentlemen</em>
        </DustedHeading>
        <p className="max-w-[44ch] text-[length:var(--text-lead)]">{founderStory.paragraphs[0]}</p>
      </div>
    </section>
  );
}
