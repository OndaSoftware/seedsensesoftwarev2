import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isPrefixedLocale, prefixedLocales } from "@/i18n/config";
import { getAllArticleParams } from "@/lib/resources/content";
import { ArticleView } from "@/views/resources/article";
import { articleMetadata } from "@/views/resources/metadata";

export const dynamicParams = false;

/**
 * es/pt × every English article. Untranslated articles still get a page — the
 * loader falls back to English — so every /resources URL exists in every locale.
 */
export function generateStaticParams() {
  return prefixedLocales.flatMap((locale) =>
    getAllArticleParams(locale).map((params) => ({ locale, ...params })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[locale]/resources/[category]/[slug]">,
): Promise<Metadata> {
  const { locale, category, slug } = await props.params;
  if (!isPrefixedLocale(locale)) return {};
  return articleMetadata(locale, category, slug);
}

export default async function LocaleArticlePage(
  props: PageProps<"/[locale]/resources/[category]/[slug]">,
) {
  const { locale, category, slug } = await props.params;
  if (!isPrefixedLocale(locale)) notFound();
  return <ArticleView locale={locale} categorySlug={category} slug={slug} />;
}
