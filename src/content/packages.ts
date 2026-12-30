import { dessertPictures, type DessertPicture } from "./dessert-pictures";
import { glassTower, popsicleCollections } from "./menu";

export type Package = {
  slug: string;
  name: string;
  guests: string;
  /** Flavours, or what comes with the package. */
  inclusions: string[];
  picture: DessertPicture;
};

const anySize = "50 to 300 guests";

/**
 * The client's packages (client-content/price-list-*.jpg).
 * Prices are deliberately left off the site.
 */
export const packages: Package[] = [
  {
    slug: "tiramisu",
    picture: dessertPictures.tiramisu,
    name: "Tiramisu",
    guests: anySize,
    inclusions: ["The Gentleman", "The Black Tie", "The Sweetheart"],
  },
  {
    slug: "cheesecake",
    picture: dessertPictures.cheesecake,
    name: "Cheesecake",
    guests: anySize,
    inclusions: ["The Gentleman", "The Blush Gentleman", "The Blue Gentleman"],
  },
  {
    slug: "brownies-and-strawberry",
    picture: dessertPictures.brownies,
    name: "Brownies & Strawberry",
    guests: anySize,
    inclusions: ["Fudgy brownie pieces", "Fresh strawberry chunks", "Chocolate or caramel dip"],
  },
  {
    slug: "kulfi",
    picture: dessertPictures.kulfi,
    name: "Kulfi",
    guests: anySize,
    inclusions: ["Chocolate, Faluda, Kesar", "Kulfi Bar, Mango", "Pistachio, Kunafa"],
  },
  {
    slug: "popsicles",
    picture: dessertPictures.popsicles,
    name: "Popsicles",
    guests: anySize,
    inclusions: popsicleCollections.map((collection) => `${collection.name} collection`),
  },
  {
    slug: "tiramisu-glass-tower",
    // Cut out from the tower video's own footage, to match the other packages
    picture: {
      src: "/images/home/tiramisu-tower-cutout.jpg",
      alt: dessertPictures.glassTower.alt,
      frame: "bg-[#feeedc]",
      fit: "object-contain",
    },
    name: "Tiramisu Glass Tower",
    guests: `${glassTower.glasses} martini glasses`,
    inclusions: glassTower.includes,
  },
];

export const dessertButlerService = {
  title: "Dessert Butler Service",
  tagline: "A beautiful setup. A memorable experience.",
  description:
    "Our dessert service is created to fit the character of your event. From elegant engagement celebrations to relaxed outdoor gatherings, Sweet Gentlemen combines a clean presentation with freshly served desserts and attentive service.",
  features: [
    "Elegant dessert cart presentation",
    "Freshly served portions for guests",
    "Choice of tiramisu and cheesecake flavours",
    "Suitable for private & corporate events",
    "Custom event presentation available",
  ],
};

export function getPackageBySlug(slug: string) {
  return packages.find((p) => p.slug === slug);
}
