"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { navLinks } from "@/content/nav";
import logo from "../../../public/logo.png";

// Recolours the brown logo file to white, for use over dark backgrounds.
const LOGO_ON_DARK = "[filter:brightness(0)_invert(1)]";

/**
 * Sits clear over the hero, then turns solid maroon once the page is scrolled.
 * On the home page it stays out of sight until then.
 */
export function HomeHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled && !open;
  const pathname = usePathname();
  const hidden = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-[translate,opacity,background-color,border-color] duration-500 ease-[var(--ease-out-soft)] [view-transition-name:site-header]",
        // No translate class once shown: it would trap the full-screen phone menu in the bar.
        // Keyboard users tabbing into it bring it into view.
        hidden &&
          "pointer-events-none -translate-y-full opacity-0 focus-within:pointer-events-auto focus-within:translate-none focus-within:opacity-100",
        solid
          ? "bg-plum border-[var(--color-line-dark)] text-white"
          : "border-transparent text-white",
      )}
    >
      <div className="relative z-10 mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Sweet Gentlemen, home" className="py-1.5">
          <Image src={logo} alt="" priority className={clsx("h-8 w-auto lg:h-10", LOGO_ON_DARK)} />
        </Link>

        <nav aria-label="Primary" className="hidden gap-9 lg:flex">
          {navLinks
            .filter((link) => link.key !== "HOME")
            .map((link) => (
              <Link
                key={link.key}
                href={link.href}
                aria-label={link.label}
                aria-current={pathname === link.href ? "page" : undefined}
                className="nav-link label py-3 text-current! no-underline"
              >
                {/* Each letter rolls up in turn, with a kraft-coloured copy following it */}
                <span aria-hidden="true" className="nav-link-text">
                  {Array.from(link.label, (letter, index) => (
                    <span
                      key={index}
                      data-letter={letter}
                      style={{ "--i": index } as React.CSSProperties}
                    >
                      {letter}
                    </span>
                  ))}
                </span>
              </Link>
            ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="home-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2.5 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span className={clsx("h-px w-6 bg-current", open && "translate-y-[3.5px] rotate-45")} />
          <span
            className={clsx("h-px w-6 bg-current", open && "-translate-y-[3.5px] -rotate-45")}
          />
        </button>
      </div>

      {open && (
        <nav
          id="home-menu"
          aria-label="Primary"
          // A phone on its side is too short for one column
          className="bg-plum fixed inset-0 flex flex-col items-center justify-center gap-2 lg:hidden [@media(max-height:530px)]:grid [@media(max-height:530px)]:grid-cols-3 [@media(max-height:530px)]:content-center [@media(max-height:530px)]:justify-items-center [@media(max-height:530px)]:px-16"
        >
          {navLinks.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 font-[family-name:var(--font-display)] text-[28px] text-white! no-underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
