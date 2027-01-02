import type { Metadata } from "next";
import { site } from "@/content/site";

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
  /** Set false for pages that shouldn't be indexed (e.g. thank-you states). */
  index?: boolean;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  index = true,
  image,
}: BuildMetadataArgs): Metadata {
  const url = `${site.url}${path}`;

  const images = [
    image
      ? { url: image, width: 1200, height: 630, alt: title }
      : { url: site.shareImage, width: 1200, height: 630, alt: site.shareImageAlt },
  ];

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_LK",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export function absoluteUrl(path: string) {
  return `${site.url}${path}`;
}
