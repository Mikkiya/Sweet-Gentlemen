import type { ReactNode } from "react";
import { clsx } from "clsx";
import { IconWhatsApp } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/content/site";
import { BowTie } from "./BowTie";

const linkClass = "inline-block py-2 text-white! no-underline hover:opacity-70";

const detailsClass = clsx(
  "mx-auto mt-16 grid gap-8",
  site.showEmail ? "max-w-[860px] sm:grid-cols-3" : "max-w-[580px] sm:grid-cols-2",
);

/** `bowTie` adds the ribbon that ties itself and brings the details in one by one; used on the home page only. */
export function HomeContact({ bowTie = false }: { bowTie?: boolean }) {
  const details = (
    <>
      <Detail label="Call">
        {site.phones.map((phone) => (
          <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className={linkClass}>
            {phone}
          </a>
        ))}
      </Detail>
      {site.showEmail && (
        <Detail label="Email">
          <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
            {site.email}
          </a>
        </Detail>
      )}
      <Detail label="Serving">
        <span className="max-w-[26ch] py-2">{site.serviceAreas.join(", ")}</span>
      </Detail>
    </>
  );

  return (
    <section
      id="contact"
      className="bg-plum overflow-x-clip px-5 py-20 text-center text-white sm:px-8 lg:py-32"
    >
      {bowTie && <BowTie />}
      <h2 className="mx-auto max-w-[14ch] text-[length:var(--text-display-md)] leading-[1.15]">
        Let&apos;s plan something <em>sweet</em>
      </h2>
      <p className="mt-4 opacity-75">Tell us about your event. We reply within a day.</p>

      <div className="mx-auto mt-9 flex max-w-[320px] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Button href="/contact" variant="light" size="lg" className="text-plum! bg-white!">
          Send an enquiry
        </Button>
        <a
          href={whatsappLink("Hi Sweet Gentlemen, I'd like to check availability.")}
          target="_blank"
          rel="noopener noreferrer"
          className="label inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md border border-[var(--color-line-dark)] px-7 text-white! no-underline hover:bg-white/10"
        >
          <IconWhatsApp size={16} aria-hidden="true" />
          WhatsApp
        </a>
      </div>

      {bowTie ? (
        <Reveal as="dl" variant="stagger" className={detailsClass}>
          {details}
        </Reveal>
      ) : (
        <dl className={detailsClass}>{details}</dl>
      )}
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
