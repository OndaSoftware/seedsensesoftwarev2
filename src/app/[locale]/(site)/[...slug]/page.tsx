import { notFound } from "next/navigation";
import { isPrefixedLocale, prefixedLocales } from "@/i18n/config";
import { keyForSlug, routeMetadata, siteRoutes, slugForKey, type SiteRouteKey } from "@/views/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  const keys = (Object.keys(siteRoutes) as SiteRouteKey[]).filter((k) => k !== "home");
  return prefixedLocales.flatMap((locale) =>
    keys.map((key) => ({ locale, slug: slugForKey(key) })),
  );
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[...slug]">) {
  const { locale, slug } = await params;
  const key = keyForSlug(slug);
  if (!isPrefixedLocale(locale) || !key) return {};
  return routeMetadata(key, locale);
}

export default async function LocalizedSitePage({ params }: PageProps<"/[locale]/[...slug]">) {
  const { locale, slug } = await params;
  const key = keyForSlug(slug);
  if (!isPrefixedLocale(locale) || !key) notFound();
  const { View } = siteRoutes[key];
  return <View />;
}
