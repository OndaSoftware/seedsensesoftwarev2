import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isPrefixedLocale, prefixedLocales } from "@/i18n/config";
import { categories } from "@/lib/resources/content";
import { CategoryView } from "@/views/resources/category";
import { categoryMetadata } from "@/views/resources/metadata";

export const dynamicParams = false;

/** es/pt × every category (slugs are the same in every language). */
export function generateStaticParams() {
  return prefixedLocales.flatMap((locale) =>
    categories.map((category) => ({ locale, category: category.slug })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[locale]/resources/[category]">,
): Promise<Metadata> {
  const { locale, category } = await props.params;
  if (!isPrefixedLocale(locale)) return {};
  return categoryMetadata(locale, category);
}

export default async function LocaleCategoryPage(
  props: PageProps<"/[locale]/resources/[category]">,
) {
  const { locale, category } = await props.params;
  if (!isPrefixedLocale(locale)) notFound();
  return <CategoryView locale={locale} categorySlug={category} />;
}
