import { notFound } from "next/navigation";
import { isPrefixedLocale } from "@/i18n/config";
import { routeMetadata, siteRoutes } from "@/views/routes";

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) return {};
  return routeMetadata("home", locale);
}

export default async function LocaleHomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();
  const { View } = siteRoutes.home;
  return <View />;
}
