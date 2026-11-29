import type { Locale } from "../config";
import type { Messages } from "../translate";
import es from "./es/index";
import pt from "./pt";

/**
 * Catalogs are split by area (one JSON per area under messages/<locale>/) so
 * they can be edited independently, then merged here into one msgid → string map.
 * English is the source language and has no catalog.
 */
const catalogs: Record<Locale, Messages> = { en: {}, es, pt };

export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}
