#!/usr/bin/env node
/**
 * i18n completeness check.
 *
 *   node scripts/i18n-check.mjs                 # whole src/ tree
 *   node scripts/i18n-check.mjs src/views/about.tsx src/components/SiteFooter.tsx
 *
 * Extracts every msgid passed to  t("…")  t.rich("…")  msg("…")  (gettext-style
 * calls) with the TypeScript AST, and verifies that es + pt catalogs
 * (src/i18n/messages/<locale>/*.json) contain a non-empty translation whose
 * {placeholders} and <tags> match the source. Also reports non-literal calls
 * that cannot be extracted, duplicate keys with conflicting translations, and
 * (full runs only) catalog keys no longer used in code.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = process.cwd();
const LOCALES = ["es", "pt"];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next" || e.name === "__tests__") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|mts)$/.test(e.name) && !e.name.endsWith(".d.ts")) out.push(p);
  }
  return out;
}

const args = process.argv.slice(2);
const full = args.length === 0;
const files = full ? [...walk(path.join(root, "src")), ...walk(path.join(root, "content"))] : args.map((a) => path.resolve(root, a));

function literal(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const a = literal(node.left);
    const b = literal(node.right);
    if (a !== null && b !== null) return a + b;
  }
  if (ts.isParenthesizedExpression(node)) return literal(node.expression);
  return null;
}

const used = new Map(); // msgid -> Set(file:line)
const problems = [];
for (const file of files) {
  if (!fs.existsSync(file)) {
    problems.push(`${path.relative(root, file)}: file not found`);
    continue;
  }
  const rel = path.relative(root, file);
  const sf = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const visit = (node) => {
    if (ts.isCallExpression(node)) {
      const c = node.expression;
      const isT =
        (ts.isIdentifier(c) && (c.text === "t" || c.text === "msg")) ||
        (ts.isPropertyAccessExpression(c) && ts.isIdentifier(c.expression) && c.expression.text === "t" && c.name.text === "rich");
      if (isT && node.arguments.length > 0) {
        const arg = node.arguments[0];
        const text = literal(arg);
        const { line } = sf.getLineAndCharacterOfPosition(arg.getStart());
        if (text !== null) {
          if (!used.has(text)) used.set(text, new Set());
          used.get(text).add(`${rel}:${line + 1}`);
        } else if (ts.isTemplateExpression(arg) || ts.isBinaryExpression(arg)) {
          problems.push(`${rel}:${line + 1}: t() argument must be a plain string literal (no \${} interpolation / dynamic concatenation) — use t("… {name}", { name })`);
        }
        // identifiers / property accesses (t(post.title)) are allowed: they must come from msg() tables
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
}

const tokens = (s) => ({
  ph: [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(","),
  tags: [...s.matchAll(/<\/?([a-z][a-z0-9]*)\s*\/?>/g)].map((m) => m[1]).sort().join(","),
});

for (const locale of LOCALES) {
  const dir = path.join(root, "src/i18n/messages", locale);
  const merged = new Map();
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    let json;
    try {
      json = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    } catch (e) {
      problems.push(`${locale}/${f}: invalid JSON (${e.message})`);
      continue;
    }
    for (const [k, v] of Object.entries(json)) {
      if (merged.has(k) && merged.get(k) !== v) problems.push(`${locale}/${f}: duplicate msgid with a different translation: ${JSON.stringify(k.slice(0, 70))}`);
      merged.set(k, v);
    }
  }
  const missing = [];
  for (const [id, where] of used) {
    const tr = merged.get(id);
    if (tr === undefined || tr.trim() === "") {
      missing.push(`${[...where][0]}  ${JSON.stringify(id.length > 90 ? id.slice(0, 90) + "…" : id)}`);
      continue;
    }
    const a = tokens(id), b = tokens(tr);
    if (a.ph !== b.ph) problems.push(`${locale}: placeholder mismatch {${a.ph}} vs {${b.ph}} in ${JSON.stringify(id.slice(0, 70))}`);
    if (a.tags !== b.tags) problems.push(`${locale}: rich-text tag mismatch <${a.tags}> vs <${b.tags}> in ${JSON.stringify(id.slice(0, 70))}`);
  }
  if (missing.length) problems.push(`${locale}: ${missing.length} untranslated msgid(s):\n    ` + missing.join("\n    "));
  if (full) {
    const unused = [...merged.keys()].filter((k) => !used.has(k));
    if (unused.length) console.warn(`warn ${locale}: ${unused.length} catalog key(s) not referenced in code (stale?):\n    ` + unused.slice(0, 15).map((k) => JSON.stringify(k.slice(0, 80))).join("\n    "));
  }
}

console.log(`i18n-check: ${used.size} msgids in ${files.length} file(s)`);
if (problems.length) {
  console.error("\n" + problems.join("\n"));
  process.exit(1);
}
console.log("OK");
