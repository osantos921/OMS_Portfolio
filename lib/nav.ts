export type NavItem = { href: string; label: string };

/** Header links. Skills lives in the footer and the mobile menu. */
export const primaryNav: NavItem[] = [
  { href: "/work", label: "Work" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export const mobileNav: NavItem[] = [
  { href: "/", label: "Home" },
  ...primaryNav.filter((item) => item.href !== "/contact"),
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

/** Active when on the page itself or any page beneath it. */
export const isActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
