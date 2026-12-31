"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/content/site";
import { surprise } from "@/content/surprise";
import { IconWhatsApp } from "@/components/icons";

/** On the home page it waits until the hero has scrolled out from behind it. */
export function WhatsAppButton() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === "/contact" || pathname === surprise.path) return null;

  const hidden = pathname === "/" && !pastHero;
  const message = `Hi Sweet Gentlemen! I'd like to ask about your dessert cart for an event. (via ${site.url}${pathname})`;

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={clsx(
        "border-blush/40 bg-plum text-cream hover:bg-cocoa fixed right-5 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border shadow-[0_8px_24px_rgb(58_31_39_/_0.35)] transition-[translate,opacity,visibility,background-color] duration-500 ease-[var(--ease-out-soft)] lg:hidden",
        hidden && "invisible translate-y-6 opacity-0",
      )}
    >
      <IconWhatsApp size={26} />
    </a>
  );
}
