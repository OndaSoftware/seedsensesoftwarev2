import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/resources/article-card";
import { Breadcrumbs } from "@/components/resources/breadcrumbs";
import { CategoryIcon } from "@/components/resources/category-icon";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { getArticlesInCategory, getCategory } from "@/lib/resources/content";

export function CategoryView({
  locale,
  categorySlug,
}: {
  locale: Locale;
  categorySlug: string;
}) {
  const t = getT(locale);
  const category = getCategory(categorySlug, locale);
  if (!category) notFound();

  const articles = getArticlesInCategory(categorySlug, locale);

  return (
    <article>
      <Breadcrumbs items={[{ label: category.title }]} />

      <header className="mt-5">
        <span className="flex items-center gap-2 text-[0.6875rem] font-medium tracking-wide text-muted-foreground uppercase">
          <CategoryIcon
            name={category.icon}
            className="size-3.5 text-brand-link"
          />
          {t("Topic")}
        </span>
        <h1 className="mt-2.5 text-[2rem] leading-tight font-semibold tracking-[-0.02em]">
          {category.title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-[1.0625rem] leading-relaxed text-pretty text-muted-foreground">
          {category.description}
        </p>
        <p className="tabular mt-4 border-t border-border pt-4 text-xs text-muted-foreground">
          {articles.length === 1
            ? t("{count} guide", { count: articles.length })
            : t("{count} guides", { count: articles.length })}
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="mt-10 rounded-xl border border-border bg-muted/60 p-6 text-sm text-muted-foreground">
          {t("No guides in this topic yet.")}
        </p>
      ) : (
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.href} article={article} />
          ))}
        </div>
      )}
    </article>
  );
}
