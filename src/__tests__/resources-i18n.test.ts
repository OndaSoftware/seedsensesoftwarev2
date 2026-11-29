/**
 * @jest-environment node
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { generateStaticParams as localeArticleParams } from "@/app/[locale]/(resources)/resources/[category]/[slug]/page";
import { generateStaticParams as localeCategoryParams } from "@/app/[locale]/(resources)/resources/[category]/page";
import {
  generateMetadata as localeLayoutMetadata,
  generateStaticParams as localeLayoutParams,
} from "@/app/[locale]/(resources)/layout";
import { metadata as englishLayoutMetadata } from "@/app/(resources)/layout";
import { prefixedLocales } from "@/i18n/config";
import {
  categories,
  getAllArticles,
  getCategoriesWithArticles,
  getCategory,
  loadLocalizedArticlesFrom,
  translatedArticlesDir,
} from "@/lib/resources/content";
import { toResourcesHref } from "@/lib/resources/href";
import { NOINDEX_METADATA } from "@/lib/resources/no-index";
import { buildSearchIndex } from "@/lib/resources/search-index";
import { formatArticleDate } from "@/lib/resources/site";

// Route modules are imported for their params/metadata only; their views pull
// in MDX (ESM-only) and fonts, which this node-environment suite doesn't need.
jest.mock("@/views/resources/article", () => ({ ArticleView: () => null }));
jest.mock("@/views/resources/category", () => ({ CategoryView: () => null }));
jest.mock("@/components/resources/ResourcesRoot", () => ({ __esModule: true, default: () => null }));

/* ── fixtures ────────────────────────────────────────────────────────────── */

const tempDirs: string[] = [];
afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

function fixture(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "seedsense-help-i18n-"));
  tempDirs.push(root);
  for (const [relativePath, contents] of Object.entries(files)) {
    const fullPath = path.join(root, relativePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, contents);
  }
  return root;
}

const mdx = (frontmatter: string, body = "Body.") => `---\n${frontmatter}\n---\n\n${body}\n`;

const ENGLISH = {
  "trials/create-a-trial.mdx": mdx(
    `title: "Create a trial"\ndescription: "How to create a trial."\norder: 1\nfeatured: true\nupdated: "2026-08-19"`,
    "## Before you start",
  ),
  "trials/the-trial-catalog.mdx": mdx(
    `title: "The trial catalog"\ndescription: "Find trials."\norder: 2\nupdated: "2026-08-19"`,
  ),
};

/* ── locale fallback ─────────────────────────────────────────────────────── */

describe("loadLocalizedArticlesFrom", () => {
  it("uses the translation when present and falls back to English otherwise", () => {
    const english = fixture(ENGLISH);
    const spanish = fixture({
      "trials/create-a-trial.mdx": mdx(
        `title: "Crear un ensayo"\ndescription: "Cómo crear un ensayo."\norder: 1\nfeatured: true\nupdated: "2026-09-01"`,
        "## Antes de empezar",
      ),
    });

    const articles = loadLocalizedArticlesFrom(english, spanish, "es");

    expect(articles.map((a) => [a.href, a.title, a.contentLocale])).toEqual([
      ["/resources/trials/create-a-trial", "Crear un ensayo", "es"],
      ["/resources/trials/the-trial-catalog", "The trial catalog", "en"],
    ]);
    expect(articles[0].headings[0]).toMatchObject({ text: "Antes de empezar" });
    expect(articles[0].updated).toBe("2026-09-01");
  });

  it("keeps navigation-shaping frontmatter from the English original", () => {
    const english = fixture(ENGLISH);
    const spanish = fixture({
      "trials/create-a-trial.mdx": mdx(
        `title: "Crear un ensayo"\ndescription: "D"\norder: 9\nfeatured: false\npopular: true\nupdated: "2026-09-01"`,
      ),
    });

    const [first] = loadLocalizedArticlesFrom(english, spanish, "es");

    expect(first).toMatchObject({ order: 1, featured: true, popular: false });
  });

  it("returns English untouched when the translation directory is missing", () => {
    const english = fixture(ENGLISH);
    const articles = loadLocalizedArticlesFrom(english, path.join(english, "nope"), "pt");
    expect(articles.every((a) => a.contentLocale === "en")).toBe(true);
    expect(articles).toHaveLength(2);
  });

  it("validates translations with the same strict schema", () => {
    const english = fixture(ENGLISH);
    const spanish = fixture({
      "trials/create-a-trial.mdx": mdx(
        `title: "Crear"\ndescription: "D"\norder: 1\nupdated: "2026-09-01"\nfeautred: true`,
      ),
    });
    expect(() => loadLocalizedArticlesFrom(english, spanish, "es")).toThrow(/feautred/);
  });

  it("rejects a translation that has no English original", () => {
    const english = fixture(ENGLISH);
    const spanish = fixture({
      "trials/crear-un-ensayo.mdx": mdx(
        `title: "Crear"\ndescription: "D"\norder: 1\nupdated: "2026-09-01"`,
      ),
    });
    expect(() => loadLocalizedArticlesFrom(english, spanish, "es")).toThrow(/no English original/);
  });
});

/* ── the real content, per locale ────────────────────────────────────────── */

describe.each(prefixedLocales)("shipped content in %s", (locale) => {
  const english = getAllArticles("en");
  const localized = getAllArticles(locale);

  it("loads without validation errors and covers every English article", () => {
    expect(localized.map((a) => a.href).sort()).toEqual(english.map((a) => a.href).sort());
  });

  it("translates category titles and descriptions", () => {
    const trials = getCategory("trials", locale)!;
    expect(trials.title).not.toBe(getCategory("trials")!.title);
    expect(getCategoriesWithArticles(locale).map((c) => c.slug)).toEqual(
      categories.map((c) => c.slug),
    );
  });

  it("builds a search index with locale-less hrefs and translated category names", () => {
    const documents = buildSearchIndex(locale);
    expect(documents).toHaveLength(english.length);
    for (const document of documents) {
      expect(document.href).toMatch(/^\/resources\/[a-z0-9-]+\/[a-z0-9-]+$/);
    }
    const trialDoc = documents.find((d) => d.categorySlug === "trials")!;
    expect(trialDoc.categoryTitle).toBe(getCategory("trials", locale)!.title);
  });

  it("only contains translations for English articles, in-article links resolving", () => {
    const dir = translatedArticlesDir(locale);
    if (!fs.existsSync(dir)) return;
    const hrefs = new Set(english.map((a) => a.href));
    hrefs.add("/resources");
    hrefs.add("/resources/contact");
    for (const c of categories) hrefs.add(`/resources/${c.slug}`);

    const broken: string[] = [];
    for (const folder of fs.readdirSync(dir)) {
      for (const file of fs.readdirSync(path.join(dir, folder))) {
        const body = fs.readFileSync(path.join(dir, folder, file), "utf8");
        for (const match of body.matchAll(/\]\((\/[^)#\s]*)/g)) {
          const target = toResourcesHref(match[1].replace(/\/$/, ""));
          if (!hrefs.has(target)) broken.push(`${locale}/${folder}/${file} → ${match[1]}`);
        }
      }
    }
    expect(broken).toEqual([]);
  });
});

/* ── localized routes ────────────────────────────────────────────────────── */

describe("localized route params", () => {
  it("generates the es and pt root layouts", () => {
    expect(localeLayoutParams()).toEqual([{ locale: "es" }, { locale: "pt" }]);
  });

  it("generates every category in every prefixed locale", () => {
    const params = localeCategoryParams();
    expect(params).toHaveLength(prefixedLocales.length * categories.length);
    expect(params).toContainEqual({ locale: "pt", category: "trials" });
  });

  it("generates every English article in every prefixed locale", () => {
    const params = localeArticleParams();
    const english = getAllArticles();
    expect(params).toHaveLength(prefixedLocales.length * english.length);
    for (const article of english) {
      for (const locale of prefixedLocales) {
        expect(params).toContainEqual({
          locale,
          category: article.categorySlug,
          slug: article.slug,
        });
      }
    }
  });
});

describe("noindex on every help-center locale", () => {
  it("the English layout carries NOINDEX_METADATA", () => {
    expect(englishLayoutMetadata.robots).toBe(NOINDEX_METADATA);
  });

  it.each([...prefixedLocales, "xx"])("the localized layout for %s carries NOINDEX_METADATA", async (locale) => {
    const metadata = await localeLayoutMetadata({
      params: Promise.resolve({ locale }),
      children: null,
    } as unknown as LayoutProps<"/[locale]">);
    expect(metadata.robots).toBe(NOINDEX_METADATA);
  });

  it("translates the layout title", async () => {
    const metadata = await localeLayoutMetadata({
      params: Promise.resolve({ locale: "es" }),
      children: null,
    } as unknown as LayoutProps<"/[locale]">);
    expect(metadata.title).toMatchObject({ default: "Centro de ayuda de SeedSense" });
  });
});

/* ── links and dates ─────────────────────────────────────────────────────── */

describe("toResourcesHref with a locale", () => {
  it("prefixes root-relative article links for the reader's language", () => {
    expect(toResourcesHref("/trials/create-a-trial", "es")).toBe(
      "/es/resources/trials/create-a-trial",
    );
    expect(toResourcesHref("/", "pt")).toBe("/pt/resources");
    expect(toResourcesHref("/resources/tasks", "pt")).toBe("/pt/resources/tasks");
  });

  it("stays unprefixed in English", () => {
    expect(toResourcesHref("/trials/create-a-trial", "en")).toBe(
      "/resources/trials/create-a-trial",
    );
  });
});

describe("formatArticleDate", () => {
  it("formats per locale", () => {
    expect(formatArticleDate("2026-08-19", "en")).toBe("August 19, 2026");
    expect(formatArticleDate("2026-08-19", "es")).toBe("19 de agosto de 2026");
    expect(formatArticleDate("2026-08-19", "pt")).toBe("19 de agosto de 2026");
  });
});
