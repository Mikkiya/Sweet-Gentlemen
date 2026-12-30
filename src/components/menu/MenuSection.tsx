import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { DessertPicture } from "@/content/dessert-pictures";
import { Button } from "@/components/ui/Button";
import { InViewVideo } from "@/components/home/InViewVideo";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { ScrollScene } from "@/components/home/ScrollScene";
import { Drips } from "./Drips";

/** One dessert on the menu: heading, photograph, then its flavours and prices. */
export function MenuSection({
  id,
  tone = "light",
  eyebrow,
  title,
  lead,
  picture,
  upright = false,
  children,
}: {
  id: string;
  tone?: "light" | "dark";
  eyebrow: string;
  /** Left out on a dessert's own page, where the page title is the same */
  title?: ReactNode;
  lead: string;
  picture: DessertPicture;
  /** For a tall picture or video, shown in a narrower frame */
  upright?: boolean;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      className={clsx(
        "menu-section relative scroll-mt-28 px-5 py-20 sm:px-8 lg:py-24",
        dark
          ? // Overlaps the brown band above by a hair, or a light line can show in the join
            "menu-dark bg-plum -mt-px text-white"
          : "text-plum bg-white",
      )}
    >
      <Drips className={dark ? "text-white" : "text-plum"} flip={dark} />
      <ScrollScene from={0.88} to={0.5} className="sifted">
        <SectionIntro eyebrow={eyebrow} title={title}>
          {lead}
        </SectionIntro>
      </ScrollScene>
      <div className={clsx("mx-auto mb-10", upright ? "max-w-[405px]" : "max-w-[720px]")}>
        <PhotoSlot
          tone={tone}
          src={picture.src}
          alt={picture.alt}
          className={clsx(
            "w-full",
            upright ? "aspect-[9/16]" : "aspect-[4/3] md:aspect-[16/9]",
            picture.frame,
          )}
          imageClassName={picture.fit}
          sizes="(min-width: 784px) 720px, 100vw"
        >
          {picture.video && <InViewVideo src={picture.video} />}
        </PhotoSlot>
      </div>
      {children}
      <p className="mt-10 text-center">
        {dark ? (
          <Button href="/contact" variant="light" size="lg" className="text-plum! bg-white!">
            Enquire now
          </Button>
        ) : (
          <Button href="/contact" size="lg" className="text-cream!">
            Enquire now
          </Button>
        )}
      </p>
    </section>
  );
}
