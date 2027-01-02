import type { ReactNode } from "react";
import { clsx } from "clsx";
import { BowTie } from "@/components/home/BowTie";
import { site, whatsappLink } from "@/content/site";

const linkClass = "inline-block py-2 text-white! no-underline hover:opacity-70";

export function ContactDetails() {
  return (
    <section className="bg-plum overflow-x-clip px-5 py-16 text-center text-white sm:px-8 lg:py-24">
      <h2 className="sr-only">Other ways to reach us</h2>
      <BowTie />
      <dl
        className={clsx(
          "mx-auto grid gap-9",
          site.showEmail
            ? "max-w-[1040px] sm:grid-cols-2 lg:grid-cols-4"
            : "max-w-[860px] sm:grid-cols-3",
        )}
      >
        <Detail label="Call">
          {site.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className={linkClass}>
              {phone}
            </a>
          ))}
        </Detail>
        <Detail label="Message">
          <a
            href={whatsappLink("Hi Sweet Gentlemen, I'd like to check availability.")}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            WhatsApp
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram
          </a>
        </Detail>
        {site.showEmail && (
          <Detail label="Email">
            <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
              {site.email}
            </a>
          </Detail>
        )}
        <Detail label="Hours">
          <span className="py-2">Monday to Saturday, 9am to 7pm</span>
          <span className="max-w-[26ch] py-2 opacity-75">{site.serviceAreas.join(", ")}</span>
        </Detail>
      </dl>
    </section>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="micro mb-1 opacity-60">{label}</dt>
      <dd className="flex flex-col items-center">{children}</dd>
    </div>
  );
}
