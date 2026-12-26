import { Reveal } from "@/components/ui/Reveal";
import type { ReactNode } from "react";
import { SectionHeader } from "./SectionHeader";

type Step = {
  numeral: string;
  icon: ReactNode;
  title: string;
  description: string;
};

export function StepsTimeline({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow: string;
  heading: ReactNode;
  steps: Step[];
}) {
  return (
    <div>
      <SectionHeader eyebrow={eyebrow} heading={heading} />
      <Reveal
        variant="stagger"
        className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10"
      >
        <div
          className="steps-line absolute top-8 right-[16.6%] left-[16.6%] hidden h-px bg-[var(--color-line)] lg:block"
          aria-hidden="true"
        />
        {steps.map((step) => (
          <div
            key={step.title}
            className="relative grid grid-cols-[auto_1fr] gap-x-4 lg:flex lg:flex-col lg:items-center lg:gap-3 lg:text-center"
          >
            <div className="border-plum bg-blush text-plum row-span-3 flex h-14 w-14 items-center justify-center rounded-full border lg:h-16 lg:w-16">
              {step.icon}
            </div>
            <span className="text-cocoa font-[family-name:var(--font-display)] text-[15px] italic">
              {step.numeral}
            </span>
            <h3 className="text-[length:var(--text-h3)]">{step.title}</h3>
            <p className="text-cocoa max-w-[320px] text-[length:var(--text-small)]">
              {step.description}
            </p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
