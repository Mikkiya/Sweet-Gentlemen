import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { clsx } from "clsx";

type PhotoSlotProps = {
  /** Leave out until the real photograph arrives; a labelled placeholder shows instead. */
  src?: StaticImageData | string;
  /** An upright version shown on phones instead */
  tallSrc?: string;
  alt: string;
  /** Sets the size: pass an aspect ratio or a height. */
  className?: string;
  /** Styles the picture itself, e.g. `object-contain` to show all of it */
  imageClassName?: string;
  tone?: "light" | "dark";
  sizes?: string;
  priority?: boolean;
  /** Laid over the photo */
  children?: ReactNode;
};

export function PhotoSlot({
  src,
  tallSrc,
  alt,
  className,
  imageClassName = "object-cover",
  tone = "light",
  sizes = "100vw",
  priority,
  children,
}: PhotoSlotProps) {
  if (src) {
    return (
      <div className={clsx("relative overflow-hidden", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={clsx(imageClassName, tallSrc && "max-sm:hidden")}
        />
        {tallSrc && (
          <Image
            src={tallSrc}
            alt={alt}
            fill
            sizes={sizes}
            className={clsx(imageClassName, "sm:hidden")}
          />
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={clsx(
        "placeholder-texture relative flex items-center justify-center p-3",
        tone === "light" ? "text-cocoa bg-[#f3f1ef]" : "bg-plum-soft text-white",
        className,
      )}
    >
      <span className="micro text-center">Photo: {alt}</span>
    </div>
  );
}
