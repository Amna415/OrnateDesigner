/** Client-safe shared constants (no database imports). */

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Interior",
  "Architecture",
  "Landscape",
  "Hospitality",
] as const;

export const PROJECT_STATUSES = ["Concept", "In progress", "Completed"] as const;

export const BUDGET_RANGES = [
  "Not decided yet",
  "Under PKR 1,000,000",
  "PKR 1,000,000 – 3,000,000",
  "PKR 3,000,000 – 8,000,000",
  "PKR 8,000,000 – 20,000,000",
  "Above PKR 20,000,000",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;
