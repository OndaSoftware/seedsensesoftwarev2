import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleFeedback } from "@/components/resources/article-feedback";
import { Breadcrumbs } from "@/components/resources/breadcrumbs";
import { MdxContent } from "@/components/resources/mdx/mdx-content";
import { TableOfContents } from "@/components/resources/table-of-contents";
import { VideoEmbed } from "@/components/resources/video-embed";
import { VideoPlaceholder } from "@/components/resources/video-placeholder";
import { localeHtmlLang, localizeHref, type Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { getAdjacentArticles, getArticle, getCategory } from "@/lib/resources/content";
import { formatArticleDate } from "@/lib/resources/site";

export function ArticleView({
  locale,
  categorySlug,
  slug,
}: {
  locale: Locale;
  categorySlug: string;
  slug: string;
}) {
  const t = getT(locale);
  const article = getArticle(categorySlug, slug, locale);
  const category = getCategory(categorySlug, locale);
  if (!article || !category) notFound();

  const { previous, next } = getAdjacentArticles(categorySlug, slug, locale);
  // An untranslated guide is served in English: say so to the browser and
  // screen readers, so pronunciation and translation prompts are right.
  const contentLang =
    article.contentLocale === locale ? undefined : localeHtmlLang[article.contentLocale];

  return (
    <div className="flex gap-10">
      <article lang={contentLang} className="min-w-0 max-w-2xl flex-1">
        <Breadcrumbs
          items={[
            { label: category.title, href: `/resources/${category.slug}` },
            { label: article.title },
          ]}
        />

        <header className="mt-5">
          <p className="mb-2.5 text-[0.6875rem] font-medium tracking-wide text-muted-foreground uppercase">
            {category.title}
          </p>
          <h1 className="text-[2.125rem] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">
            {article.title}
          </h1>
          <p className="mt-3.5 text-[1.125rem] leading-relaxed text-pretty text-muted-foreground">
            {article.description}
          </p>
          <p className="tabular mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" aria-hidden />
              {t("{minutes} min read", { minutes: article.readingTimeMinutes })}
            </span>
            <span aria-hidden>·</span>
            <span>
              {t.rich("Updated {date}", {
                date: () => (
                  <time dateTime={article.updated}>
                    {formatArticleDate(article.updated, locale)}
                  </time>
                ),
              })}
            </span>
          </p>
        </header>

        {article.youtubeId ? (
          <VideoEmbed
            youtubeId={article.youtubeId}
            title={article.title}
            duration={article.videoDuration}
            videoTitle={article.videoTitle}
            related={article.videoRelated}
          />
        ) : article.videoPending ? (
          <VideoPlaceholder title={article.title} />
        ) : null}

        <div className="prose-article mt-8">
          <MdxContent source={article.body} />
        </div>

        <div className="mt-12">
          <ArticleFeedback articleTitle={article.title} />
        </div>

        {(previous || next) && (
          <nav
            aria-label={t("More in this topic")}
            className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={localizeHref(locale, previous.href)}
                className="group flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors duration-150 hover:border-foreground/20 hover:bg-muted/50"
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3.5" aria-hidden />
                  {t("Previous")}
                </span>
                <span className="font-medium text-balance group-hover:text-brand-link">
                  {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link
                href={localizeHref(locale, next.href)}
                className="group flex flex-col gap-1 rounded-xl border border-border p-4 text-right transition-colors duration-150 hover:border-foreground/20 hover:bg-muted/50"
              >
                <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                  {t("Next")}
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
                <span className="font-medium text-balance group-hover:text-brand-link">
                  {next.title}
                </span>
              </Link>
            ) : null}
          </nav>
        )}
      </article>

      <aside className="hidden w-56 shrink-0 xl:block">
        <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <TableOfContents headings={article.headings} />
        </div>
      </aside>
    </div>
  );
}
