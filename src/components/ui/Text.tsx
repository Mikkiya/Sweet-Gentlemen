import type { ElementType, ReactNode } from "react";
import { clsx } from "clsx";

type TextProps = {
  as?: ElementType;
  size?: "lead" | "body" | "small";
  muted?: boolean;
  className?: string;
  children: ReactNode;
};

const sizeClasses: Record<NonNullable<TextProps["size"]>, string> = {
  lead: "text-[length:var(--text-lead)]",
  body: "text-[length:var(--text-body)]",
  small: "text-[length:var(--text-small)]",
};

export function Text({ as: Tag = "p", size = "body", muted, className, children }: TextProps) {
  return (
    <Tag className={clsx(sizeClasses[size], muted && "text-cocoa", className)}>{children}</Tag>
  );
}
