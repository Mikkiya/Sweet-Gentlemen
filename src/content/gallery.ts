import type { StaticImageData } from "next/image";
import heroTray from "../../public/images/hero-tray.jpg";
import cupHandoff from "../../public/images/home/cup-handoff.jpg";
import scoopingServer from "../../public/images/home/feedback-background.jpg";
import coupleCup from "../../public/images/home/gallery-couple-cup.jpg";
import tray from "../../public/images/home/gallery-tray.jpg";
import wedding from "../../public/images/home/gallery-wedding.jpg";
import gentlemanWithTray from "../../public/images/home/gentleman-with-tray.jpg";
import labelledCupTray from "../../public/images/home/labelled-cup-tray.jpg";
import namedCup from "../../public/images/home/named-cup.jpg";
import scoopingClose from "../../public/images/home/scooping-close.jpg";
import scoopingTiramisu from "../../public/images/home/scooping-tiramisu.jpg";
import trayCloseUp from "../../public/images/home/tray-close-up.jpg";

/** The client's event photographs, shown in this order. Add new ones here. */
export const galleryPhotos: { src: StaticImageData; alt: string }[] = [
  { src: wedding, alt: "A server handing dessert to a bride and groom by the water" },
  { src: coupleCup, alt: "A dessert cup labelled with the couple's names" },
  { src: scoopingServer, alt: "A server scooping tiramisu into a cup" },
  { src: tray, alt: "The Sweet Gentlemen tray with tiramisu, cups and gold spoons" },
  { src: gentlemanWithTray, alt: "A gentleman serving guests from the dessert tray" },
  { src: cupHandoff, alt: "A dessert cup handed to the groom" },
  { src: scoopingTiramisu, alt: "Tiramisu being scooped into a cup" },
  { src: namedCup, alt: "A cup of tiramisu labelled with the couple's names" },
  { src: heroTray, alt: "The white Sweet Gentlemen tray held in black gloves" },
  { src: labelledCupTray, alt: "A labelled cup above the trays of tiramisu" },
  { src: scoopingClose, alt: "A gold spoon filling a cup with tiramisu" },
  { src: trayCloseUp, alt: "Cups and tiramisu trays ready to serve" },
];

/**
 * The client's Instagram reels, shown in this order. The id is the part of the reel's
 * address after /reel/. Reels must be public and upright (9:16).
 */
export const galleryReels: { id: string; title: string }[] = [
  // These play on the site
  { id: "DeW0Zy5sqwH", title: "Serving the guests" },
  { id: "DdO3QL_sszt", title: "The gentlemen arrive" },
  // Instagram only plays these on its own site, most likely because of their music
  { id: "Dhfhm3VhP-C", title: "Sunset by the water" },
  { id: "Dg4Zkt4Id-A", title: "In the garden" },
  { id: "DdBplfuSaSU", title: "Making tiramisu" },
];
