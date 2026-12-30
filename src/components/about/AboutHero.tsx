import Image from "next/image";
import apron from "../../../public/images/home/about-hero.jpg";

/** Opening band over a blurred photo of the branded apron. */
export function AboutHero() {
  return (
    <div className="bg-plum relative isolate flex flex-col items-center gap-4 overflow-hidden px-5 pt-28 pb-12 text-center text-white lg:pt-36 lg:pb-16">
      {/* Slightly enlarged so the blur doesn't leave pale edges */}
      <Image
        src={apron}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 scale-105 object-cover blur-[2px]"
      />
      {/* Keeps the white words readable over the cream apron */}
      <div className="bg-plum/65 absolute inset-0 -z-10" />
      <p className="eyebrow">Our story</p>
      <h1 className="max-w-[16ch] text-[length:var(--text-display-lg)] leading-[1.1]">
        The <em>gentlemen</em> behind the desserts
      </h1>
      <p className="max-w-[44ch] text-[length:var(--text-lead)]">
        Refined presentation, handcrafted desserts and warm service, created for every kind of
        celebration.
      </p>
    </div>
  );
}
