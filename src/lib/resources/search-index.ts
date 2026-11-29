import { defaultLocale, type Locale } from "@/i18n/config";

import { getAllArticles, getLocalizedCategories, toPlainText } from "./content";

/**
 * A flat, serialisable projection of every article, built once at build time
 * and handed to the client search dialog.
 *
 * At roughly forty articles this is a few kilobytes gzipped, which is far
 * cheaper than standing up a search service or an API route.
 *
 * One index per locale: titles, excerpts and category names are in the
 * reader's language (falling back to English for untranslated articles).
 * `href` stays locale-less; the dialog localizes it when navigating.
 */
export type SearchDocument = {
  href: string;
  title: string;
  description: string;
  categorySlug: string;
  categoryTitle: string;
  headings: string;
  keywords: string;
  excerpt: string;
  hasVideo: boolean;
};

/** Enough body text to match on, without shipping whole articles. */
const EXCERPT_LENGTH = 320;

export function buildSearchIndex(locale: Locale = defaultLocale): SearchDocument[] {
  const categoryTitles = new Map(
    getLocalizedCategories(locale).map((category) => [category.slug, category.title]),
  );
  return getAllArticles(locale).map((article) => ({
    href: article.href,
    title: article.title,
    description: article.description,
    categorySlug: article.categorySlug,
    categoryTitle: categoryTitles.get(article.categorySlug) ?? article.categorySlug,
    headings: article.headings.map((heading) => heading.text).join(" · "),
    keywords: article.keywords.join(" "),
    excerpt: toPlainText(article.body).slice(0, EXCERPT_LENGTH),
    hasVideo: Boolean(article.youtubeId),
  }));
}
