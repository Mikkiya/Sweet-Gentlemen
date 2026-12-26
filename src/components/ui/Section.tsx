import type { ElementType, ReactNode } from "react";
import { clsx } from "clsx";
import { Container } from "./Container";

type Tone = "blush" | "cream" | "plum" | "plum-deep";

const toneClasses: Record<Tone, string> = {
  blush: "bg-blush text-plum",
  cream: "bg-cream text-plum",
  plum: "bg-plum text-cream",
  "plum-deep": "bg-plum-deep text-cream",
};

type SectionProps = {
  tone?: Tone;
  as?: ElementType;
  spacing?: "default" | "tight" | "loose" | "none";
  id?: string;
  className?: string;
  containerClassName?: string;
  containerSize?: "default" | "narrow" | "full";
  "aria-label"?: string;
  children: ReactNode;
};

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  none: "",
  tight: "py-8 md:py-12 lg:py-14",
  default: "py-12 md:py-16 lg:py-20",
  loose: "py-14 md:py-20 lg:py-24",
};

export function Section({
  tone = "blush",
  as: Tag = "section",
  spacing = "default",
  id,
  className,
  containerClassName,
  containerSize = "default",
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag id={id} className={clsx(toneClasses[tone], spacingClasses[spacing], className)} {...rest}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </Tag>
  );
}
