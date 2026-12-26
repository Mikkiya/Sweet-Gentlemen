import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { DessertPicture } from "@/content/dessert-pictures";
import { Button } from "@/components/ui/Button";
import { PhotoSlot } from "@/components/home/PhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { TiramisuReveal } from "@/components/home/TiramisuReveal";

/** One dessert on the menu: heading, photograph, then its flavours and prices. */
export function MenuSection({
  id,
  tone = "light",
  eyebrow,
  title,
  lead,
  picture,
  children,
}: {
  id: string;
  tone?: "light" | "dark";
  eyebrow: string;
  title: ReactNode;
  lead: string;
  picture: DessertPicture;
  children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      id={id}
      className={clsx(
        "scroll-mt-16 border-t px-5 py-16 sm:px-8 lg:py-24",
        dark ? "bg-plum border-transparent text-white" : "border-[var(--color-line)] bg-white",
      )}
    >
      <SectionIntro eyebrow={eyebrow} title={title}>
        {lead}
      </SectionIntro>
      <TiramisuReveal light className="mx-auto mb-10 max-w-[720px]">
        <PhotoSlot
          tone={tone}
          src={picture.src}
          alt={picture.alt}
          className={clsx("aspect-[4/3] w-full md:aspect-[16/9]", picture.frame)}
          imageClassName={picture.fit}
          sizes="(min-width: 784px) 720px, 100vw"
        />
      </TiramisuReveal>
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

export function Flavours({ items }: { items: { name: string; note?: string }[] }) {
  return (
    <ul className="mx-auto mb-10 flex max-w-[720px] flex-col gap-6 text-center md:flex-row md:justify-center">
      {items.map((item) => (
        <li key={item.name} className="md:flex-1">
          <h3 className="text-[length:var(--text-h3)] leading-tight">{item.name}</h3>
          {item.note && <p className="mt-1 opacity-85">{item.note}</p>}
        </li>
      ))}
    </ul>
  );
}
