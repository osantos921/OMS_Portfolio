export type NavItem = { href: string; label: string };

/** Header links (plan §11). Contact is a separate button; Skills lives in the footer and mobile menu. */
export const primaryNav: NavItem[] = [
  { href: "/work", label: "Work" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
];

export const mobileNav: NavItem[] = [
  { href: "/", label: "Home" },
  ...primaryNav,
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];
