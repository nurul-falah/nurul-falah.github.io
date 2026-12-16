import type { Locale } from "./types";

/**
 * Label of the Plan page (/plan), used for the page heading and the menu item.
 * It cannot go through the tx() catalog: the Indonesian source "Rencana" is already a
 * catalog key for the status badge, translated as "Planned" / "مخطط".
 */
export const PLAN_PAGE_LABEL: Record<Locale, string> = {
  id: "Rencana",
  en: "Plan",
  ar: "الخطة",
};
