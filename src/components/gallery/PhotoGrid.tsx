"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { IconChevronLeft, IconChevronRight, IconClose } from "@/components/icons";
import { ScrollScene } from "@/components/home/ScrollScene";
import { galleryPhotos } from "@/content/gallery";

const control = "flex h-11 w-11 items-center justify-center rounded-full border border-white/40";

/** Photographs in columns; tapping one opens it full screen. */
export function PhotoGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = open === null ? null : galleryPhotos[open];
  const isOpen = open !== null;

  // The native dialog handles Escape and keeps keyboard focus inside.
  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const step = (by: number) =>
    setOpen((index) =>
      index === null ? index : (index + by + galleryPhotos.length) % galleryPhotos.length,
    );

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <>
      <ul className="mx-auto max-w-[1040px] columns-2 gap-3 md:columns-3 md:gap-5">
        {galleryPhotos.map((item, index) => (
          <ScrollScene
            as="li"
            from={0.95}
            to={0.55}
            key={item.alt}
            className="warming mb-3 break-inside-avoid md:mb-5"
          >
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`View photo: ${item.alt}`}
              className="block w-full cursor-zoom-in overflow-hidden"
            >
              <Image
                src={item.src}
                alt=""
                sizes="(min-width: 768px) 340px, 50vw"
                placeholder="blur"
                className="h-auto w-full"
              />
            </button>
          </ScrollScene>
        ))}
      </ul>

      {photo && (
        <dialog
          ref={dialog}
          onClose={() => setOpen(null)}
          onKeyDown={onKeyDown}
          aria-label={photo.alt}
          className="bg-plum-deep fixed inset-0 m-0 flex h-dvh max-h-none w-screen max-w-none flex-col gap-3 p-4 text-white"
        >
          {/* On a phone held sideways the buttons sit beside the photo, to leave it the height */}
          <div className="flex justify-end [@media(max-height:530px)]:absolute [@media(max-height:530px)]:top-4 [@media(max-height:530px)]:right-4 [@media(max-height:530px)]:z-10">
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className={control}
            >
              <IconClose />
            </button>
          </div>
          <div className="relative flex-1">
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex justify-center gap-6 [@media(max-height:530px)]:absolute [@media(max-height:530px)]:right-4 [@media(max-height:530px)]:bottom-4 [@media(max-height:530px)]:z-10 [@media(max-height:530px)]:gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={control}
            >
              <IconChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={control}
            >
              <IconChevronRight />
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
