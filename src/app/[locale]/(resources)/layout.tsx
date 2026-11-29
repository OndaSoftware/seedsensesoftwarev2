import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ResourcesRoot from "@/components/resources/ResourcesRoot";
import { isPrefixedLocale, prefixedLocales } from "@/i18n/config";
import { NOINDEX_METADATA } from "@/lib/resources/no-index";
import { resourcesLayoutMetadata } from "@/views/resources/metadata";

/**
 * Root layout for the translated help center: /es/resources/…, /pt/resources/….
 * A sibling root layout of src/app/[locale]/(site)/layout.tsx (the translated
 * marketing site); both sit under [locale] with no shared parent layout.
 *
 * Its metadata carries NOINDEX_METADATA exactly like the English tree — layer 2
 * of 3 keeping the help center out of search results in every language. See
 * src/lib/resources/no-index.ts.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  // Even an unexpected locale must never produce an indexable page.
  if (!isPrefixedLocale(locale)) return { robots: NOINDEX_METADATA };
  return resourcesLayoutMetadata(locale);
}

export default async function LocaleResourcesRootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();
  return <ResourcesRoot locale={locale}>{children}</ResourcesRoot>;
}
