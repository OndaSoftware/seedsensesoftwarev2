import type { Metadata } from "next";

import { getAllArticleParams } from "@/lib/resources/content";
import { ArticleView } from "@/views/resources/article";
import { articleMetadata } from "@/views/resources/metadata";

export function generateStaticParams() {
  return getAllArticleParams();
}

export async function generateMetadata(
  props: PageProps<"/resources/[category]/[slug]">,
): Promise<Metadata> {
  const { category, slug } = await props.params;
  return articleMetadata("en", category, slug);
}

export default async function ArticlePage(
  props: PageProps<"/resources/[category]/[slug]">,
) {
  const { category, slug } = await props.params;
  return <ArticleView locale="en" categorySlug={category} slug={slug} />;
}
