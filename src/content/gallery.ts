import type { StaticImageData } from "next/image";
import heroTray from "../../public/images/hero-tray.jpg";
import cupHandoff from "../../public/images/home/cup-handoff.jpg";
import gentlemanWithTray from "../../public/images/home/gentleman-with-tray.jpg";
import labelledCupTray from "../../public/images/home/labelled-cup-tray.jpg";
import namedCup from "../../public/images/home/named-cup.jpg";
import scoopingClose from "../../public/images/home/scooping-close.jpg";
import scoopingTiramisu from "../../public/images/home/scooping-tiramisu.jpg";
import trayCloseUp from "../../public/images/home/tray-close-up.jpg";

/** The client's event photographs, shown in this order. Add new ones here. */
export const galleryPhotos: { src: StaticImageData; alt: string }[] = [
  { src: gentlemanWithTray, alt: "A gentleman serving guests from the dessert tray" },
  { src: cupHandoff, alt: "A dessert cup handed to the groom" },
  { src: scoopingTiramisu, alt: "Tiramisu being scooped into a cup" },
  { src: namedCup, alt: "A cup of tiramisu labelled with the couple's names" },
  { src: heroTray, alt: "The white Sweet Gentlemen tray held in black gloves" },
  { src: labelledCupTray, alt: "A labelled cup above the trays of tiramisu" },
  { src: scoopingClose, alt: "A gold spoon filling a cup with tiramisu" },
  { src: trayCloseUp, alt: "Cups and tiramisu trays ready to serve" },
];
