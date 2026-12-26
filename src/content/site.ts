export const site = {
  name: "Sweet Gentlemen",
  tagline: "A taste of elegance",
  description:
    "Handcrafted tiramisu, cheesecake and event dessert catering, served by cart or tray by Sweet Gentlemen in Colombo, Sri Lanka.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sweetgentlemen.lk",
  locale: "en-LK",
  phones: ["+94 76 889 2465", "+94 76 410 0005"],
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94768892465",
  instagramHandle: "@sweet_gentlemen",
  instagramUrl: "https://www.instagram.com/sweet_gentlemen",
  email: process.env.ENQUIRY_TO_EMAIL || "hello@sweetgentlemen.lk",
  serviceAreas: ["Colombo", "Gampaha", "Kalutara", "Kandy", "Galle"],
  foundedYear: 2026,
} as const;

export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}
