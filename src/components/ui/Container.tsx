import type { ElementType, ReactNode } from "react";
import { clsx } from "clsx";

type ContainerProps = {
  as?: ElementType;
  size?: "default" | "narrow" | "full";
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Tag = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Tag
      className={clsx(
        "mx-auto w-full px-5 sm:px-10 lg:px-16 xl:px-[120px]",
        size === "default" && "max-w-[1440px]",
        size === "narrow" && "max-w-[760px]",
        size === "full" && "max-w-none px-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
