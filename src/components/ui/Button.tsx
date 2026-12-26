import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { clsx } from "clsx";

type Variant = "solid" | "outline" | "light" | "outline-light" | "link";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  solid: "bg-plum text-cream hover:bg-cocoa",
  outline: "border border-plum text-plum hover:bg-plum/10",
  light: "bg-blush text-plum hover:bg-cream",
  "outline-light": "border border-blush text-cream hover:bg-blush/10",
  link: "label border-b border-current pb-2 hover:text-cocoa",
};

const sizeClasses: Record<Size, string> = {
  md: "h-11 px-6",
  lg: "h-12 px-7",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button({
  variant = "solid",
  size = "md",
  fullWidth,
  icon,
  className,
  children,
  href,
  ...rest
}: ButtonProps) {
  const isLink = variant === "link";
  const classes = clsx(
    "label inline-flex items-center justify-center gap-2 pt-[3px] transition-[color,background-color,border-color,scale] duration-150",
    !isLink && "rounded-md active:scale-[0.98]",
    !isLink && sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  );
}
