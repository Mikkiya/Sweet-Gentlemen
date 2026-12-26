"use client";

import { useId, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import heroPhoto from "../../../public/images/home/gentleman-with-tray.jpg";

const SAMPLE_NAMES = "Amaya & Dinesh";

/**
 * Home hero. The memorable element is the cup label: the same oval sticker the
 * gentlemen put on every cup, which visitors can type their own names into.
 * The names travel to the enquiry form via ?names=.
 */
export function HomeHero() {
  const [names, setNames] = useState(SAMPLE_NAMES);
  const inputId = useId();
  const hintId = useId();

  const trimmed = names.trim();
  const enquiryHref =
    trimmed && trimmed !== SAMPLE_NAMES
      ? `/contact?names=${encodeURIComponent(trimmed)}`
      : "/contact";

  // Long names shrink so they always sit inside the oval.
  const nameSize =
    trimmed.length > 22
      ? "text-[13px] sm:text-[14px]"
      : trimmed.length > 16
        ? "text-[15px] sm:text-[17px]"
        : "text-[17px] sm:text-[20px]";

  return (
    <section className="bg-cream text-plum">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-7 px-5 pt-7 pb-12 sm:px-10 md:pt-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-14 xl:px-[120px]">
        <div className="flex flex-col gap-4 lg:col-span-7 lg:gap-6 lg:pr-10">
          <p className="enter eyebrow text-cocoa">Dessert catering in Colombo</p>
          <h1
            style={{ "--delay": "80ms" } as CSSProperties}
            className="enter max-w-[14ch] font-[family-name:var(--font-display)] text-[length:var(--text-display-lg)] leading-[1.04] tracking-[-0.02em] [text-wrap:balance] lg:max-w-[12ch]"
          >
            Tiramisu, served by gentlemen.
          </h1>
          <p
            style={{ "--delay": "160ms" } as CSSProperties}
            className="enter max-w-[46ch] text-[length:var(--text-lead)] leading-[1.5] [text-wrap:pretty]"
          >
            Our gentlemen carry the dessert tray through your celebration and serve every cup by
            hand: tiramisu, cheesecake, kulfi and more, at weddings, engagements and parties across
            Colombo.
          </p>
          <div
            style={{ "--delay": "240ms" } as CSSProperties}
            className="enter mt-1 flex flex-col gap-2.5 sm:flex-row sm:gap-3"
          >
            <Button href={enquiryHref} size="lg" fullWidth className="sm:w-auto">
              Check availability
            </Button>
            <Button href="/gallery" variant="outline" size="lg" fullWidth className="sm:w-auto">
              View gallery
            </Button>
          </div>
        </div>

        <figure className="lg:col-span-5">
          <div className="relative">
            <div className="overflow-hidden rounded-[10px]">
              <Image
                src={heroPhoto}
                alt="A Sweet Gentlemen server in a branded apron and black gloves carries the white dessert tray through guests on a lawn, holding a cup of tiramisu"
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="enter-photo aspect-[4/5] w-full rounded-[10px] object-cover object-[50%_30%] lg:aspect-auto lg:h-[min(640px,calc(100svh-80px-7rem))] lg:min-h-[440px]"
              />
            </div>

            {/* The cup label */}
            <div
              className="absolute bottom-3 left-3 motion-safe:animate-[sticker-on_700ms_var(--ease-out-soft)_450ms_both] sm:bottom-6 sm:left-6 lg:bottom-[14%] lg:-left-8"
              style={{ transform: "rotate(-6deg)" }}
            >
              <div className="bg-cream text-logo ring-kraft/40 focus-within:outline-plum flex h-[96px] w-[180px] flex-col items-center justify-center gap-1.5 rounded-[50%] px-5 shadow-[0_1px_2px_rgb(43_22_29/0.3),0_6px_18px_-6px_rgb(43_22_29/0.35),inset_0_0_0_5px_var(--color-cream),inset_0_0_0_6px_var(--color-kraft)] ring-1 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 sm:h-[116px] sm:w-[210px]">
                <label htmlFor={inputId} className="sr-only">
                  Names for your cups
                </label>
                <input
                  id={inputId}
                  value={names}
                  onChange={(e) => setNames(e.target.value)}
                  maxLength={30}
                  autoComplete="off"
                  spellCheck={false}
                  aria-describedby={hintId}
                  className={`hover:border-kraft focus:border-kraft w-full border-b border-dashed border-transparent bg-transparent text-center font-[family-name:var(--font-display)] leading-tight italic outline-none ${nameSize}`}
                />
                <span className="flex items-center gap-2 font-[family-name:var(--font-label)] text-[7px] tracking-[0.3em] whitespace-nowrap uppercase">
                  <span className="bg-kraft h-px w-4" aria-hidden="true" />
                  Sweet Gentlemen
                  <span className="bg-kraft h-px w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
          <figcaption
            id={hintId}
            className="text-cocoa mt-2.5 max-w-[44ch] text-[14px] leading-[1.45] lg:ml-auto lg:text-right"
          >
            Every cup can carry your names. Type yours on the label to see it.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
