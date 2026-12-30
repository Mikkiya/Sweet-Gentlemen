import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { clsx } from "clsx";

/**
 * Short brown opening band, so the clear header sits on a dark ground. With a `photo`
 * it grows taller and the photo fades into the brown below.
 */
export function MenuHero({
  title,
  photo,
  photoClassName,
  children,
}: {
  title: ReactNode;
  photo?: StaticImageData;
  /** Which part of the photo to show, e.g. `object-top` */
  photoClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={clsx(
        "bg-plum flex flex-col items-center gap-4 px-5 pt-28 pb-8 text-center text-white lg:pt-36 lg:pb-10",
        photo && "relative isolate min-h-[420px] justify-end overflow-hidden lg:min-h-[540px]",
      )}
    >
      {photo && (
        <>
          <Image
            src={photo}
            alt=""
            fill
            priority
            sizes="100vw"
            className={clsx("-z-10 object-cover", photoClassName)}
          />
          {/* Keeps the white words readable */}
          <div className="bg-plum/60 absolute inset-0 -z-10" />
          <div className="from-plum absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t to-transparent" />
        </>
      )}
      <h1 className="text-[length:var(--text-display-lg)] leading-[1.1]">{title}</h1>
      {children}
    </div>
  );
}
