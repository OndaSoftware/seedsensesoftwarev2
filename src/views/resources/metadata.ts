import type { Metadata } from "next";

import { localeHtmlLang, locales, localizeHref, type Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { getArticle, getCategory } from "@/lib/resources/content";
import { NOINDEX_METADATA } from "@/lib/resources/no-index";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/resources/site";

/**
 * Metadata for the help center, shared by the English route files under
 * src/app/(resources) and the localized ones under src/app/[locale]/(resources).
 */

/**
 * Root-layout metadata for one locale. Carries NOINDEX_METADATA — layer 2 of
 * the no-index policy (src/lib/resources/no-index.ts) — so every page under
 * /resources, /es/resources and /pt/resources inherits it.
 */
export function resourcesLayoutMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  const siteName = t(SITE_NAME);
  return {
    title: { default: siteName, template: `%s · ${siteName}` },
    description: t(SITE_TAGLINE),
    robots: NOINDEX_METADATA,
  };
}

/** Canonical + hreflang alternates for a locale-less help-center path. */
function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeHtmlLang[l]] = localizeHref(l, path);
  languages["x-default"] = path;
  return { canonical: localizeHref(locale, path), languages };
}

export function resourcesHomeMetadata(locale: Locale): Metadata {
  return { alternates: alternates(locale, "/resources/") };
}

export function categoryMetadata(locale: Locale, categorySlug: string): Metadata {
  const category = getCategory(categorySlug, locale);
  if (!category) return {};
  return {
    title: category.title,
    description: category.description,
    alternates: alternates(locale, `/resources/${category.slug}/`),
  };
}

export function articleMetadata(
  locale: Locale,
  categorySlug: string,
  slug: string,
): Metadata {
  const article = getArticle(categorySlug, slug, locale);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: alternates(locale, `${article.href}/`),
  };
}

export function contactMetadata(locale: Locale): Metadata {
  const t = getT(locale);
  return {
    title: t("Contact support"),
    description: t("Reach the SeedSense team when a guide does not answer your question."),
    alternates: alternates(locale, "/resources/contact/"),
  };
}
