import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isPrefixedLocale } from "@/i18n/config";
import { ContactView } from "@/views/resources/contact";
import { contactMetadata } from "@/views/resources/metadata";

export const dynamicParams = false;

export async function generateMetadata(
  props: PageProps<"/[locale]/resources/contact">,
): Promise<Metadata> {
  const { locale } = await props.params;
  if (!isPrefixedLocale(locale)) return {};
  return contactMetadata(locale);
}

export default async function LocaleContactPage(props: PageProps<"/[locale]/resources/contact">) {
  const { locale } = await props.params;
  if (!isPrefixedLocale(locale)) notFound();
  return <ContactView locale={locale} />;
}
