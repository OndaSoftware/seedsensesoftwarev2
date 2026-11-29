/**
 * Locale configuration shared by server and client code.
 *
 * URL scheme (the site is a static export, so there is no server to negotiate):
 *   English  → unprefixed   /about/
 *   Spanish  → /es/about/
 *   Portuguese → /pt/about/
 */
export const locales = ["en", "es", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
/** Locales that live under a URL prefix. */
export const prefixedLocales = ["es", "pt"] as const satisfies readonly Locale[];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
};

/** BCP-47 / Open Graph tags. */
export const localeHtmlLang: Record<Locale, string> = {
  en: "en",
  es: "es",
  pt: "pt-BR",
};
export const localeOgLocale: Record<Locale, string> = {
  en: "en_US",
  es: "es_MX",
  pt: "pt_BR",
};

/** localStorage key holding the visitor's explicit language choice. */
export const LOCALE_STORAGE_KEY = "seedsense-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function isPrefixedLocale(value: unknown): value is (typeof prefixedLocales)[number] {
  return typeof value === "string" && (prefixedLocales as readonly string[]).includes(value);
}

/**
 * Picks the first supported language from a browser's preference list
 * (navigator.languages), like Accept-Language negotiation. `es-MX`, `es-419`,
 * `pt-BR`, `pt-PT` etc. match on the primary subtag. Anything unsupported falls
 * through; if nothing matches, English.
 *
 * NOTE: duplicated inline in `detectScript` below — keep them in sync.
 */
export function pickLocale(languages: readonly string[] | undefined | null): Locale {
  for (const lang of languages ?? []) {
    const primary = String(lang).toLowerCase().split(/[-_]/)[0];
    if (isLocale(primary)) return primary;
  }
  return defaultLocale;
}

/** Removes a leading /es or /pt from a pathname. Returns the locale-less path. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const match = /^\/(es|pt)(?=\/|$)/.exec(pathname);
  if (!match) return { locale: defaultLocale, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { locale: match[1] as Locale, path: rest === "" ? "/" : rest };
}

/** Prefixes an internal, root-relative href with the locale. External/hash/mailto hrefs pass through. */
export function localizeHref(locale: Locale, href: string): string {
  if (locale === defaultLocale) return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (/^\/(es|pt)(\/|$|\?|#)/.test(href)) return href;
  if (href === "/") return `/${locale}/`;
  return `/${locale}${href}`;
}

/** Path for the same page in another locale (pathname may already be prefixed). */
export function switchLocalePath(pathname: string, target: Locale): string {
  const { path } = stripLocale(pathname);
  return localizeHref(target, path);
}

/**
 * Blocking inline script placed in <head> of the ENGLISH (unprefixed) layouts.
 * If the visitor has not chosen a language, it reads navigator.languages; a
 * Spanish/Portuguese-speaking locale (es-MX, pt-BR, ...) is redirected to the
 * matching prefixed URL before first paint. A stored explicit choice wins.
 */
export const detectScript = `(function(){try{
var k=${JSON.stringify(LOCALE_STORAGE_KEY)},l=null;
try{l=localStorage.getItem(k)}catch(e){}
if(l!=="es"&&l!=="pt"&&l!=="en"){l=null;
var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];
for(var i=0;i<ls.length;i++){var p=String(ls[i]).toLowerCase().split(/[-_]/)[0];
if(p==="en"||p==="es"||p==="pt"){l=p;break}}}
if(l==="es"||l==="pt"){var c=location;c.replace("/"+l+c.pathname+c.search+c.hash)}
}catch(e){}})();`;
