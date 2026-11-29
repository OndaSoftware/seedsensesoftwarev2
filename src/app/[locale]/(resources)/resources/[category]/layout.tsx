import { notFound } from "next/navigation";

import { isPrefixedLocale } from "@/i18n/config";
import { CategoryShell } from "@/views/resources/category-shell";

/** Topic sidebar around every translated category and article page. */
export default async function LocaleCategoryLayout({
  children,
  params,
}: LayoutProps<"/[locale]/resources/[category]">) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();
  return <CategoryShell locale={locale}>{children}</CategoryShell>;
}
