// Main menu and footer pages. A page shows in the menu and footer only when
// `ready` is true, so visitors never land on a missing page. Turn each flag on
// in the stage that builds that page (stage 2: audience pages, stage 3: About
// and Blog).

export type NavItem = {
  label: string;
  href: string;
  ready: boolean;
};

export const PROFESSIONALS_PATH = "/ai-crm-for-advisors-and-consultants";
export const BUSINESSES_PATH = "/restaurant-banquet-business-systems";

export const mainMenu: NavItem[] = [
  { label: "Home", href: "/", ready: true },
  { label: "For Professionals", href: PROFESSIONALS_PATH, ready: false },
  { label: "For Businesses", href: BUSINESSES_PATH, ready: false },
  { label: "Pricing", href: "/pricing", ready: true },
  { label: "About", href: "/about", ready: false },
  { label: "Blog", href: "/blog", ready: false },
  { label: "Contact", href: "/contact", ready: true },
];

export const readyMenu = mainMenu.filter((item) => item.ready);

export function isReady(href: string) {
  return mainMenu.some((item) => item.href === href && item.ready);
}

/**
 * Link for an audience page. Until the page is built, it goes to the contact
 * form with the matching starting message instead.
 */
export function audienceHref(kind: "professional" | "business") {
  const path = kind === "professional" ? PROFESSIONALS_PATH : BUSINESSES_PATH;
  return isReady(path) ? path : `/contact?topic=${kind}`;
}
