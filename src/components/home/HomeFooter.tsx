import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconInstagram, IconWhatsApp } from "@/components/icons";
import { navLinks } from "@/content/nav";
import { productCategories } from "@/content/products";
import { site, whatsappLink } from "@/content/site";
import logo from "../../../public/logo.png";
import watermark from "../../../public/logo-landscape-white.png";

const social = [
  {
    label: "WhatsApp",
    href: whatsappLink("Hi Sweet Gentlemen, I'd like to check availability."),
    icon: <IconWhatsApp size={22} />,
  },
  { label: "Instagram", href: site.instagramUrl, icon: <IconInstagram size={22} /> },
  site.showEmail && {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 6.5 8.5 7 8.5-7" />
      </svg>
    ),
  },
].filter((item) => item !== false);

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Allergens", href: "/allergens" },
];

const linkClass = "inline-block py-2.5 text-white! no-underline opacity-75 hover:opacity-100";

export function HomeFooter() {
  return (
    // Extra bottom padding on phones keeps the WhatsApp button off the text.
    <footer className="bg-plum-deep relative isolate overflow-hidden px-5 pt-14 pb-28 text-white sm:px-8 lg:pt-20 lg:pb-10">
      {/* Faint landscape logo behind the content */}
      <Image
        src={watermark}
        alt=""
        aria-hidden="true"
        sizes="100vw"
        className="pointer-events-none absolute bottom-16 left-1/2 -z-10 h-auto w-[94%] max-w-[1400px] -translate-x-1/2 opacity-[0.06] lg:bottom-20"
      />

      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr] lg:gap-x-10">
          <div className="col-span-2 lg:col-span-1">
            <Image
              src={logo}
              alt={site.name}
              className="h-14 w-auto [filter:brightness(0)_invert(1)]"
            />
            <p className="mt-5 max-w-[34ch] opacity-75">
              Handcrafted desserts, served by cart or tray for weddings, engagements and events.
            </p>
          </div>

          <Column title="Explore">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Our desserts">
            {productCategories.map((product) => (
              <li key={product.slug}>
                <Link href={`/menu/${product.slug}`} className={linkClass}>
                  {product.name}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Stay in touch" className="col-span-2 lg:col-span-1">
            <li className="max-w-[34ch] opacity-75">
              Follow along for new flavours and moments from our events.
            </li>
            <li className="mt-4 -ml-3 flex gap-2">
              {social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex h-11 w-11 items-center justify-center text-white! opacity-85 hover:opacity-100"
                >
                  {item.icon}
                </a>
              ))}
            </li>
            <li className="mt-3 text-[15px] opacity-75">Monday to Saturday, 9am to 7pm</li>
          </Column>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-[var(--color-line-dark)] pt-6 text-center lg:flex-row lg:justify-between">
          <p className="text-[15px] opacity-75">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            {legal.map((link) => (
              <Link key={link.href} href={link.href} className={`text-[15px] ${linkClass}`}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function Column({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="eyebrow mb-4">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}
