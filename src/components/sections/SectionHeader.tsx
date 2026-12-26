import { Reveal } from "@/components/ui/Reveal";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Text } from "@/components/ui/Text";

type SectionHeaderProps = {
  align?: "center" | "split";
  eyebrow?: string;
  heading: ReactNode;
  lead?: string;
  action?: ReactNode;
};

export function SectionHeader({
  align = "center",
  eyebrow,
  heading,
  lead,
  action,
}: SectionHeaderProps) {
  if (align === "split") {
    return (
      <Reveal className="mb-7 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div className="flex flex-col gap-3">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading size="h2">{heading}</Heading>
        </div>
        {lead && (
          <Text muted className="max-w-[400px]">
            {lead}
          </Text>
        )}
        {action}
      </Reveal>
    );
  }

  return (
    <Reveal className="mb-7 flex flex-col items-center gap-3 text-center lg:mb-10">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading size="h2">{heading}</Heading>
      {lead && (
        <Text muted className="max-w-[560px]">
          {lead}
        </Text>
      )}
    </Reveal>
  );
}
