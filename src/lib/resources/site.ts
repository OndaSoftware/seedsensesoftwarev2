import { msg } from "@/i18n/translate";
import type { Locale } from "@/i18n/config";

/**
 * Single place for the details that appear across the help center.
 *
 * SITE_NAME, SITE_TAGLINE and SUPPORT_RESPONSE_TIME are English msgids —
 * render them through `t()` / `getT(locale)`.
 */

export const SITE_NAME = msg("SeedSense Help Center");
export const SITE_TAGLINE = msg(
  "Guides and video walkthroughs for running seed trials with SeedSense.",
);

export const SUPPORT_EMAIL = "support@seedsensesoftware.com";
export const SUPPORT_RESPONSE_TIME = msg("one business day");

/** BCP-47 tag used to format dates per help-center locale. */
export const DATE_LOCALES: Record<Locale, string> = {
  en: "en-US",
  es: "es-MX",
  pt: "pt-BR",
};

/** `2026-08-19` → "August 19, 2026" / "19 de agosto de 2026". */
export function formatArticleDate(isoDate: string, locale: Locale): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(DATE_LOCALES[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** The main marketing/app site, linked from the header. */
export const APP_URL = "https://app.seedsensesoftware.com";

/**
 * Universal / App Link used on phones and tablets. Claimed by the native app,
 * and falls through to a store-dispatch page when it is not installed. Kept in
 * step with `site.openAppUrl` in src/lib/site.ts — the help center keeps its
 * own constants module so it stays independent of the marketing chrome.
 */
export const OPEN_APP_URL = "https://app.seedsensesoftware.com/open/";
