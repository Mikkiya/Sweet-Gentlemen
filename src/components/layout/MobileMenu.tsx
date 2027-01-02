"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/content/nav";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function MobileMenuToggle({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleButtonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full border border-current lg:hidden"
      >
        <span
          className="block h-px w-[18px] bg-current transition-transform duration-300"
          style={{ transform: open ? "translateY(3.5px) rotate(45deg)" : "none" }}
        />
        <span
          className="block h-px w-[18px] bg-current transition-transform duration-300"
          style={{ transform: open ? "translateY(-3.5px) rotate(-45deg)" : "none" }}
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col px-6 pt-10 pb-9 lg:hidden ${
            dark ? "text-cream bg-black" : "bg-blush text-plum"
          }`}
        >
          <button ref={closeButtonRef} className="sr-only" onClick={() => setOpen(false)}>
            Close menu
          </button>
          <nav aria-label="Primary" className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.key}
                href={link.href}
                style={{ transitionDelay: `${index * 40}ms` }}
                className="flex items-center justify-between border-b border-[var(--color-line)] py-[18px] no-underline"
              >
                <span
                  className={`font-[family-name:var(--font-display)] text-[26px] leading-none ${
                    index === 0 ? "italic" : ""
                  }`}
                >
                  {link.label}
                </span>
                <span className="micro text-cocoa">0{index + 1}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-5 pt-8">
            <Button href="/contact" fullWidth size="lg">
              Book the cart
            </Button>
            <div className="micro text-cocoa flex flex-col gap-2 sm:flex-row sm:justify-between">
              <span>{site.showEmail ? site.email : site.phones[0]}</span>
              <span>Instagram · {site.instagramHandle}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
