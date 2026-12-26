import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";
import { Section } from "@/components/ui/Section";

type PageHeaderProps = {
  eyebrow: string;
  heading: ReactNode;
  lead?: string;
  tone?: "blush" | "cream";
};

export function PageHeader({ eyebrow, heading, lead, tone = "blush" }: PageHeaderProps) {
  return (
    <Section tone={tone} spacing="none" className="pt-24 pb-16 lg:pt-[140px] lg:pb-[72px]">
      <div className="flex flex-col items-center gap-6 text-center lg:gap-[30px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading level={1} size="display-xl" className="max-w-[18ch]">
          {heading}
        </Heading>
        {lead && (
          <Text size="lead" muted className="max-w-[560px]">
            {lead}
          </Text>
        )}
      </div>
    </Section>
  );
}
