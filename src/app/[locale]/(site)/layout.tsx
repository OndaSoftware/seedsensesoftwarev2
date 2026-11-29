import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteRoot from "@/components/SiteRoot";
import { isPrefixedLocale, localeOgLocale, prefixedLocales } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) return {};
  const t = getT(locale);
  return {
    metadataBase: new URL(site.url),
    title: site.name,
    description: t(
      "SeedSense by Onda - A modern software platform to streamline seed trialing data for large and small seed companies.",
    ),
    openGraph: { siteName: site.name, type: "website", locale: localeOgLocale[locale] },
  };
}

export default async function LocaleRootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();
  return <SiteRoot locale={locale}>{children}</SiteRoot>;
}
