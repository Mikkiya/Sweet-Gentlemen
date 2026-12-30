import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/components/seo/schema";
import { LogoIntroScript } from "@/components/home/LogoIntro";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { PageTransition } from "@/components/layout/PageTransition";
import { SkipLink } from "@/components/layout/SkipLink";
import "@/styles/globals.css";

// Kept in the project so builds don't depend on Google Fonts. Latin letters only;
// the regular and medium/light weights share one variable file.
const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display.woff2", weight: "400 500", style: "normal" },
    { path: "../fonts/playfair-display-italic.woff2", weight: "400 500", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-garamond.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cormorant-garamond-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const josefin = localFont({
  src: "../fonts/josefin-sans.woff2",
  weight: "300 400",
  variable: "--font-josefin",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata({
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    path: "/",
  }),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The home page's opening marks <html> before React starts (LogoIntro)
    <html
      lang="en-LK"
      suppressHydrationWarning
      className={`${playfair.variable} ${cormorant.variable} ${josefin.variable}`}
    >
      <body>
        <LogoIntroScript />
        <JsonLd data={organizationSchema()} />
        <SkipLink />
        {children}
        <WhatsAppButton />
        <PageTransition />
      </body>
    </html>
  );
}
