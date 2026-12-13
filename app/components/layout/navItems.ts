import type { SectionId } from "@/app/lib/i18n/locales";

/** Four destinations. Skills stay off the bar — the palette and the scroll reach them. */
export const NAV_IDS = ["work", "experience", "path", "contact"] as const satisfies readonly SectionId[];

export type NavId = (typeof NAV_IDS)[number];

export const OBSERVED_SECTIONS = [
  "hero",
  "work",
  "experience",
  "skills",
  "path",
  "contact",
] as const satisfies readonly SectionId[];

export const MOBILE_MENU_ID = "mobile-menu";

export interface NavItem {
  id: NavId;
  href: string;
  label: string;
  current: boolean;
}

/** Work stays current on the project pages. */
export function navIsCurrent(id: NavId, active: SectionId | null, onProjects: boolean): boolean {
  if (id === "work") {
    return onProjects || active === "work";
  }
  if (onProjects) return false;
  return active === id;
}
