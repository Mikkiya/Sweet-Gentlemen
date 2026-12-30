import type { Metadata } from "next";
import { Suspense } from "react";
import serverWithGuests from "../../../public/images/home/contact-hero.jpg";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { generalFaqs } from "@/content/faqs";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { FaqList } from "@/components/home/FaqList";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { SectionIntro } from "@/components/home/SectionIntro";
import { MenuHero } from "@/components/menu/MenuHero";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/components/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Book the Cart",
  description: `Tell ${site.name} about your event and we'll confirm availability and a tailored quote within a day.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <HomeHeader />
      <main id="main">
        <JsonLd data={faqSchema(generalFaqs)} />
        <MenuHero
          photo={serverWithGuests}
          photoClassName="object-[50%_22%]"
          title={
            <>
              Let&apos;s plan something <em>sweet</em>
            </>
          }
        >
          <p className="opacity-75">Tell us about your event. We reply within a day.</p>
        </MenuHero>

        <section className="bg-plum px-5 py-12 text-white sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[640px]">
            <Suspense fallback={null}>
              <EnquiryForm />
            </Suspense>
          </div>
        </section>

        <ContactDetails />

        <section className="bg-plum px-5 py-16 text-white sm:px-8 lg:py-28">
          <SectionIntro
            eyebrow="Questions"
            title={
              <>
                Good to <em>know</em>
              </>
            }
          />
          <FaqList faqs={generalFaqs} tone="dark" />
        </section>
      </main>
      <HomeFooter />
    </>
  );
}
