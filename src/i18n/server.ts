import { createT, type TFunction } from "./translate";
import { getMessages } from "./messages";
import type { Locale } from "./config";

/** Translator for server code (metadata, server components). */
export function getT(locale: Locale): TFunction {
  return createT(locale, getMessages(locale));
}
