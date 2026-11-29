import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { z } from "zod";

import {
  categories,
  categorySlugs,
  getCategory as getEnglishCategory,
  type Category,
} from "@content/categories";

import { defaultLocale, type Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";

/**
 * Reads `content/articles/<category>/<slug>.mdx` into a validated, ordered
 * registry.
 *
 * Localization: a translated article lives at
 * `content/i18n/<locale>/articles/<category>/<slug>.mdx` with the same
 * frontmatter schema. Every English article exists in every locale — when no
 * translation is present the English one is served (same slug, category and
 * href), so the help center never has holes. Article `href`s are always
 * locale-less (`/resources/<category>/<slug>`); the locale prefix is added at
 * render time (`@/i18n/link`, `localizeHref`, `toResourcesHref(href, locale)`).
 *
 * Design note: every problem found while loading is collected and thrown as a
 * single aggregated error. Failing on the first bad file means fixing content
 * one build at a time; failing with the whole list means fixing it once.
 */

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
/** `content/i18n/<locale>/articles` */
export function translatedArticlesDir(locale: Locale): string {
  return path.join(process.cwd(), "content", "i18n", locale, "articles");
}
const ARTICLE_EXTENSIONS = [".mdx", ".md"];

/**
 * `strictObject` so an unknown key is an error. A typo like `feautred: true`
 * would otherwise parse fine and quietly drop the article off the homepage.
 */
const frontmatterSchema = z.strictObject({
  title: z.string().min(1, "title must not be empty"),
  description: z.string().min(1, "description must not be empty"),
  order: z.number().int().nonnegative(),
  /** YouTube IDs are exactly 11 characters of [A-Za-z0-9_-]. */
  youtubeId: z
    .string()
    .regex(
      /^[A-Za-z0-9_-]{11}$/,
      "youtubeId must be an 11-character YouTube video ID, not a full URL",
    )
    .optional(),
  /** Marks the video slot as intentionally empty, pending recording. */
  videoPending: z.boolean().default(false),
  videoDuration: z
    .string()
    .regex(/^\d{1,2}:\d{2}$/, "videoDuration must look like 4:05")
    .optional(),
  /**
   * The recording's own title on YouTube. One video often covers several
   * articles, and the player otherwise labels itself with the article's title —
   * which would promise a walkthrough of a page the video never opens.
   */
  videoTitle: z.string().min(1, "videoTitle must not be empty").optional(),
  /** The video covers this topic but was recorded for a different article. */
  videoRelated: z.boolean().default(false),
  featured: z.boolean().default(false),
  popular: z.boolean().default(false),
  updated: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "updated must be an ISO date, e.g. 2026-08-19"),
  keywords: z.array(z.string()).default([]),
})
  /** A video label with no video behind it is a content mistake, not a no-op. */
  .superRefine((value, ctx) => {
    if (value.youtubeId) return;
    for (const field of ["videoTitle", "videoRelated"] as const) {
      if (value[field]) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${field} only applies when youtubeId is set`,
        });
      }
    }
  });

export type Frontmatter = z.infer<typeof frontmatterSchema>;

export type Heading = {
  /** 2 or 3 — h1 belongs to the page title, deeper levels are not linked. */
  level: 2 | 3;
  text: string;
  /** Matches the id rehype-slug generates, so anchors line up. */
  id: string;
};

export type Article = Frontmatter & {
  /** Language the title/description/body are actually written in. */
  contentLocale: Locale;
  slug: string;
  categorySlug: string;
  href: string;
  /** Raw MDX body with frontmatter removed. */
  body: string;
  headings: Heading[];
  readingTimeMinutes: number;
};

export type CategoryWithArticles = Category & {
  articles: Article[];
  articleCount: number;
};

/* ── parsing helpers ─────────────────────────────────────────────────────── */

/** Fenced code can contain `## comments` that are not headings. */
function stripCodeFences(markdown: string): string {
  return markdown.replace(/^```[\s\S]*?^```/gm, "");
}

export function extractHeadings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];

  for (const line of stripCodeFences(markdown).split("\n")) {
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    // Strip inline markdown so the sidebar shows words, not syntax.
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    if (!text) continue;

    headings.push({
      level: match[1].length as 2 | 3,
      text,
      id: slugger.slug(text),
    });
  }

  return headings;
}

/** Rough plain-text projection of MDX, for search and reading time. */
export function toPlainText(markdown: string): string {
  return stripCodeFences(markdown)
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readingTime(markdown: string): number {
  const words = toPlainText(markdown).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/* ── loading ─────────────────────────────────────────────────────────────── */

function articleFilesIn(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        ARTICLE_EXTENSIONS.includes(path.extname(entry.name)) &&
        !entry.name.startsWith("."),
    )
    .map((entry) => entry.name);
}

/** Reads one articles/ tree, appending every problem found to `problems`. */
function readArticleTree(
  articlesDir: string,
  contentLocale: Locale,
  problems: string[],
): Article[] {
  const articles: Article[] = [];
  const label =
    contentLocale === defaultLocale ? "articles" : `i18n/${contentLocale}/articles`;

  const folders = fs
    .readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  for (const folder of folders) {
    if (!categorySlugs.includes(folder)) {
      problems.push(
        `${label}/${folder}/ is not a registered category. ` +
          `Add it to content/categories.ts or move the articles.`,
      );
      continue;
    }

    const seenSlugs = new Map<string, string>();

    for (const file of articleFilesIn(path.join(articlesDir, folder))) {
      const relativePath = `${label}/${folder}/${file}`;
      const slug = path.basename(file, path.extname(file));

      const previous = seenSlugs.get(slug);
      if (previous) {
        problems.push(
          `${relativePath} collides with ${previous}: both resolve to /${folder}/${slug}.`,
        );
        continue;
      }
      seenSlugs.set(slug, relativePath);

      const raw = fs.readFileSync(path.join(articlesDir, folder, file), "utf8");
      const { data, content } = matter(raw);

      const parsed = frontmatterSchema.safeParse(data);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const field = issue.path.join(".") || "(root)";
          problems.push(`${relativePath} → ${field}: ${issue.message}`);
        }
        continue;
      }

      articles.push({
        ...parsed.data,
        contentLocale,
        slug,
        categorySlug: folder,
        href: `/resources/${folder}/${slug}`,
        body: content,
        headings: extractHeadings(content),
        readingTimeMinutes: readingTime(content),
      });
    }
  }

  return articles;
}

function throwIfProblems(problems: string[]): void {
  if (problems.length > 0) {
    throw new Error(
      `Invalid help center content (${problems.length} problem${
        problems.length === 1 ? "" : "s"
      }):\n` + problems.map((problem) => `  • ${problem}`).join("\n"),
    );
  }
}

/** Exported so tests can point it at a fixture directory. */
export function loadArticlesFrom(articlesDir: string): Article[] {
  if (!fs.existsSync(articlesDir)) {
    throw new Error(`Help center content directory not found: ${articlesDir}`);
  }
  const problems: string[] = [];
  const articles = readArticleTree(articlesDir, defaultLocale, problems);
  throwIfProblems(problems);
  return sortArticles(articles);
}

/**
 * English articles with each one replaced by its translation from
 * `translatedDir` when present. Exported so tests can use fixture directories.
 *
 * The translation supplies the words — title, description, keywords,
 * videoTitle, updated, body (and so headings and reading time). Everything that
 * shapes navigation or the video slot — order, featured, popular, youtubeId,
 * videoPending, videoDuration, videoRelated — always comes from the English
 * file, so every locale has the same structure even if a translator's copy of
 * the frontmatter drifts. A translation without an English original is an
 * error: it would have no URL in the English tree.
 */
export function loadLocalizedArticlesFrom(
  englishDir: string,
  translatedDir: string,
  locale: Locale,
): Article[] {
  const english = loadArticlesFrom(englishDir);
  if (locale === defaultLocale || !fs.existsSync(translatedDir)) return english;

  const problems: string[] = [];
  const translated = new Map(
    readArticleTree(translatedDir, locale, problems).map((article) => [
      article.href,
      article,
    ]),
  );
  const englishHrefs = new Set(english.map((article) => article.href));
  for (const href of translated.keys()) {
    if (!englishHrefs.has(href)) {
      problems.push(
        `i18n/${locale}${href.replace(/^\/resources/, "/articles")} has no English original ` +
          `in content/articles — translations must use the English slug and category.`,
      );
    }
  }
  throwIfProblems(problems);

  return sortArticles(
    english.map((original) => {
      const translation = translated.get(original.href);
      if (!translation) return original;
      return {
        ...translation,
        order: original.order,
        featured: original.featured,
        popular: original.popular,
        youtubeId: original.youtubeId,
        videoPending: original.videoPending,
        videoDuration: original.videoDuration,
        videoRelated: original.videoRelated,
        videoTitle: original.youtubeId
          ? (translation.videoTitle ?? original.videoTitle)
          : undefined,
      };
    }),
  );
}

export function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort(
    (a, b) => a.order - b.order || a.title.localeCompare(b.title),
  );
}

/**
 * Cached per locale in production only. In dev the registry is rebuilt each
 * request so a newly added .mdx file shows up without restarting the server.
 */
const cachedArticles = new Map<Locale, Article[]>();

export function getAllArticles(locale: Locale = defaultLocale): Article[] {
  const cached = cachedArticles.get(locale);
  if (process.env.NODE_ENV === "production" && cached) return cached;

  const articles =
    locale === defaultLocale
      ? loadArticlesFrom(ARTICLES_DIR)
      : loadLocalizedArticlesFrom(ARTICLES_DIR, translatedArticlesDir(locale), locale);
  cachedArticles.set(locale, articles);
  return articles;
}

/* ── categories ──────────────────────────────────────────────────────────── */

/** `content/categories.ts` with title/description translated into `locale`. */
export function getLocalizedCategories(locale: Locale = defaultLocale): Category[] {
  const t = getT(locale);
  return categories.map((category) => ({
    ...category,
    title: t(category.title),
    description: t(category.description),
  }));
}

export function getCategory(
  slug: string,
  locale: Locale = defaultLocale,
): Category | undefined {
  return getLocalizedCategories(locale).find((category) => category.slug === slug);
}

/* ── queries ─────────────────────────────────────────────────────────────── */

export function getArticlesInCategory(
  categorySlug: string,
  locale: Locale = defaultLocale,
): Article[] {
  return getAllArticles(locale).filter(
    (article) => article.categorySlug === categorySlug,
  );
}

export function getArticle(
  categorySlug: string,
  slug: string,
  locale: Locale = defaultLocale,
): Article | undefined {
  return getAllArticles(locale).find(
    (article) =>
      article.categorySlug === categorySlug && article.slug === slug,
  );
}

export function getFeaturedArticles(locale: Locale = defaultLocale): Article[] {
  return getAllArticles(locale).filter((article) => article.featured);
}

export function getPopularArticles(locale: Locale = defaultLocale): Article[] {
  return getAllArticles(locale).filter((article) => article.popular);
}

export function getCategoriesWithArticles(
  locale: Locale = defaultLocale,
): CategoryWithArticles[] {
  const all = getAllArticles(locale);
  return getLocalizedCategories(locale).map((category) => {
    const inCategory = all.filter(
      (article) => article.categorySlug === category.slug,
    );
    return {
      ...category,
      articles: inCategory,
      articleCount: inCategory.length,
    };
  });
}

/** Previous/next within the same category, for the article footer. */
export function getAdjacentArticles(
  categorySlug: string,
  slug: string,
  locale: Locale = defaultLocale,
): { previous: Article | null; next: Article | null } {
  const inCategory = getArticlesInCategory(categorySlug, locale);
  const index = inCategory.findIndex((article) => article.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: inCategory[index - 1] ?? null,
    next: inCategory[index + 1] ?? null,
  };
}

/**
 * Route params for every article. Slugs and categories are identical in every
 * locale (English is the fallback), so this is locale-independent — the
 * `locale` argument exists for symmetry with the other helpers.
 */
export function getAllArticleParams(
  locale: Locale = defaultLocale,
): { category: string; slug: string }[] {
  return getAllArticles(locale).map((article) => ({
    category: article.categorySlug,
    slug: article.slug,
  }));
}

/** English category registry (untranslated msgids) — for route params. */
export { categories, getEnglishCategory };
export type { Category };
