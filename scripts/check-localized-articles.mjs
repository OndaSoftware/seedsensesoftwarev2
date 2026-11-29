#!/usr/bin/env node
/**
 * Structural parity check for translated help-center articles.
 *   node scripts/check-localized-articles.mjs [es|pt] [category ...]
 * For every English article it verifies that content/i18n/<locale>/articles/<category>/<slug>.mdx
 * exists and mirrors the source: identical non-text frontmatter, same number of
 * headings per level, same markdown links targets, same JSX component tags,
 * same fenced-code / table / list line counts, and no leftover English title.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const matter = require("gray-matter");

const [, , localeArg, ...cats] = process.argv;
const locales = localeArg ? [localeArg] : ["es", "pt"];
const src = path.join(process.cwd(), "content/articles");
const KEEP = ["order", "youtubeId", "videoPending", "videoDuration", "videoTitle", "videoRelated", "featured", "popular", "updated"];
const problems = [];
let checked = 0;

const links = (b) => [...b.matchAll(/\]\(([^)\s]+)/g)].map((m) => m[1]).sort().join("|");
const tags = (b) => [...b.matchAll(/<\/?([A-Z][A-Za-z]*)/g)].map((m) => m[1]).join("|");
const count = (b, re) => (b.match(re) || []).length;

for (const locale of locales) {
  for (const cat of fs.readdirSync(src)) {
    if (cats.length && !cats.includes(cat)) continue;
    for (const f of fs.readdirSync(path.join(src, cat)).filter((f) => f.endsWith(".mdx"))) {
      const id = `${locale}/${cat}/${f}`;
      const out = path.join(process.cwd(), "content/i18n", locale, "articles", cat, f);
      if (!fs.existsSync(out)) { problems.push(`${id}: MISSING`); continue; }
      checked++;
      const a = matter(fs.readFileSync(path.join(src, cat, f), "utf8"));
      let b;
      try { b = matter(fs.readFileSync(out, "utf8")); } catch (e) { problems.push(`${id}: bad frontmatter (${e.message})`); continue; }
      for (const k of KEEP) if (JSON.stringify(a.data[k]) !== JSON.stringify(b.data[k])) problems.push(`${id}: frontmatter "${k}" differs`);
      for (const k of ["title", "description"]) if (!b.data[k] || b.data[k] === a.data[k]) problems.push(`${id}: "${k}" missing or untranslated`);
      if (Object.keys(a.data).sort().join() !== Object.keys(b.data).sort().join()) problems.push(`${id}: frontmatter keys differ`);
      if (links(a.content) !== links(b.content)) problems.push(`${id}: link targets differ`);
      if (tags(a.content) !== tags(b.content)) problems.push(`${id}: JSX component tags differ`);
      for (const [name, re] of [["h2", /^## /gm], ["h3", /^### /gm], ["code fences", /^```/gm], ["table rows", /^\|/gm], ["list items", /^\s*(?:[-*]|\d+\.) /gm], ["images", /!\[/g]])
        if (count(a.content, re) !== count(b.content, re)) problems.push(`${id}: ${name} count differs (${count(a.content, re)} vs ${count(b.content, re)})`);
      const ratio = b.content.length / Math.max(1, a.content.length);
      if (ratio < 0.7 || ratio > 1.6) problems.push(`${id}: suspicious length ratio ${ratio.toFixed(2)}`);
    }
  }
}
console.log(`checked ${checked} localized article(s)`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("OK");
