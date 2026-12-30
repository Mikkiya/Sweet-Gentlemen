import type { StaticImageData } from "next/image";
import cupHandoff from "../../public/images/home/cup-handoff.jpg";
import labelledCupTray from "../../public/images/home/labelled-cup-tray.jpg";
import namedCup from "../../public/images/home/named-cup.jpg";

/**
 * Guest feedback: a photo of the event with the guest's own words.
 * Only add real quotes, shared with the guest's permission. Without a `quote`, the card
 * shows sample wording that says it is a placeholder.
 */
export type Feedback = {
  photo: StaticImageData;
  /** Describes the photo for people who can't see it */
  alt: string;
  quote?: string;
  /** e.g. "Nethmi & Kavin" */
  name?: string;
  /** Stars out of 5, only if the guest gave a rating */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** e.g. "Wedding, Colombo" */
  event?: string;
};

export const feedback: Feedback[] = [
  { photo: cupHandoff, alt: "A dessert cup handed to the groom" },
  { photo: namedCup, alt: "A cup of tiramisu labelled with the couple's names" },
  { photo: labelledCupTray, alt: "A labelled cup above the trays of tiramisu" },
];
