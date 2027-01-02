import type { StaticImageData } from "next/image";
import scoopingClose from "../../public/images/home/scooping-close.jpg";

/**
 * Guest feedback: a photo with the guest's own words.
 * Only add real quotes, shared with the guest's permission.
 */
export type Feedback = {
  photo: StaticImageData;
  /** Describes the photo for people who can't see it */
  alt: string;
  quote: string;
  /** e.g. "Nethmi & Kavin" */
  name: string;
  /** Stars out of 5, only if the guest gave a rating */
  rating?: 1 | 2 | 3 | 4 | 5;
  /** e.g. "Wedding, Colombo" */
  event?: string;
};

export const feedback: Feedback[] = [
  {
    photo: scoopingClose,
    alt: "Tiramisu being scooped into a cup",
    name: "Hasara Jayakody",
    quote:
      "Thank you so much for making our day so special! The tiramisu was absolutely delicious and the popsicle cart was a huge hit with everyone. A special shoutout to your amazing staff… they were so friendly and professional. From placing the order right up to the event day the entire process was smooth and well organized. Truly wonderful service! You guys nailed it!",
  },
];
