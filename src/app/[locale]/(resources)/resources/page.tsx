import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isPrefixedLocale } from "@/i18n/config";
import { ResourcesHomeView } from "@/views/resources/home";
import { resourcesHomeMetadata } from "@/views/resources/metadata";

export const dynamicParams = false;

export async function generateMetadata(
  props: PageProps<"/[locale]/resources">,
): Promise<Metadata> {
  const { locale } = await props.params;
  if (!isPrefixedLocale(locale)) return {};
  return resourcesHomeMetadata(locale);
}

export default async function LocaleResourcesHomePage(props: PageProps<"/[locale]/resources">) {
  const { locale } = await props.params;
  if (!isPrefixedLocale(locale)) notFound();
  return <ResourcesHomeView locale={locale} />;
}
