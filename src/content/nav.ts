export type NavKey = "HOME" | "ABOUT" | "MENU" | "PACKAGES" | "GALLERY" | "CONTACT";

export const navLinks: { label: string; key: NavKey; href: string }[] = [
  { label: "Home", key: "HOME", href: "/" },
  { label: "About", key: "ABOUT", href: "/about" },
  { label: "Menu", key: "MENU", href: "/menu" },
  { label: "Packages", key: "PACKAGES", href: "/packages" },
  { label: "Gallery", key: "GALLERY", href: "/gallery" },
  { label: "Contact", key: "CONTACT", href: "/contact" },
];
