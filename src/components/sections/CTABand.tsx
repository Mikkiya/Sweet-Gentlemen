import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";

type CTABandProps = {
  eyebrow: string;
  heading: ReactNode;
  buttonLabel: string;
  href: string;
};

export function CTABand({ eyebrow, heading, buttonLabel, href }: CTABandProps) {
  return (
    <Section tone="plum" spacing="loose" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 80%, rgb(107 74 58 / 0.55) 0 1px, transparent 1.5px)",
          backgroundSize: "9px 9px",
          maskImage: "radial-gradient(ellipse at 10% 90%, #000, transparent 45%)",
          WebkitMaskImage: "radial-gradient(ellipse at 10% 90%, #000, transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center gap-5 text-center lg:gap-6">
        <Eyebrow tone="light" className="text-mist">
          {eyebrow}
        </Eyebrow>
        <Heading size="display-md" className="max-w-[18ch]">
          {heading}
        </Heading>
        <Button href={href} variant="light" size="lg">
          {buttonLabel}
        </Button>
      </div>
    </Section>
  );
}
