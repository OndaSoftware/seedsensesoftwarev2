import type { Metadata } from "next";

import { categories } from "@/lib/resources/content";
import { CategoryView } from "@/views/resources/category";
import { categoryMetadata } from "@/views/resources/metadata";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(
  props: PageProps<"/resources/[category]">,
): Promise<Metadata> {
  const { category } = await props.params;
  return categoryMetadata("en", category);
}

export default async function CategoryPage(props: PageProps<"/resources/[category]">) {
  const { category } = await props.params;
  return <CategoryView locale="en" categorySlug={category} />;
}
