import type { Metadata } from "next";
import { SurpriseDome } from "@/components/surprise/SurpriseDome";
import { surprise } from "@/content/surprise";

// Says nothing about the website, so a shared link or browser tab keeps the secret
const title = "For you";
const description = "One more dessert, just for you.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: surprise.path },
  robots: { index: false, follow: false },
  openGraph: { title, description, images: [] },
  twitter: { card: "summary", title, description, images: [] },
};

export default function ForYouPage() {
  return (
    <>
      <link rel="prefetch" href="/" as="document" />
      <SurpriseDome />
    </>
  );
}
