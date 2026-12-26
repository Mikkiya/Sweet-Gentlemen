import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

type HeroProps = {
  eyebrow: string;
  headline: ReactNode;
  lead: string;
  imageAlt: string;
  actions?: ReactNode;
};

export function Hero({ eyebrow, headline, lead, imageAlt, actions }: HeroProps) {
  return (
    <section className="placeholder-texture relative h-[600px] overflow-hidden bg-[linear-gradient(170deg,#3a2315,#170C05)] lg:h-[860px]">
      <span role="img" aria-label={imageAlt} className="sr-only" />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgb(23_12_5_/_0.85)_100%)] lg:bg-[linear-gradient(90deg,rgb(23_12_5_/_0.78)_0%,rgb(23_12_5_/_0.35)_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="text-cream absolute inset-x-6 bottom-8 flex max-w-[820px] flex-col gap-[18px] sm:inset-x-10 lg:right-auto lg:bottom-[120px] lg:left-[120px] lg:gap-8">
        <Eyebrow rules="left" tone="light" className="text-[10px] lg:text-xs">
          {eyebrow}
        </Eyebrow>
        <Heading level={1} size="display-lg" className="max-w-[16ch]">
          {headline}
        </Heading>
        <Text size="lead" className="max-w-[540px] text-[#F8F1EC]">
          {lead}
        </Text>
        {actions && (
          <div className="mt-1 flex flex-col gap-2.5 sm:flex-row sm:gap-4">{actions}</div>
        )}
      </div>
    </section>
  );
}
