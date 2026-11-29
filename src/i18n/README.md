# i18n (English · Español · Português)

Static-export site → no server negotiation. English is unprefixed (`/about/`), Spanish `/es/about/`, Portuguese `/pt/about/`.
English visitors whose browser languages (or stored choice) say es/pt are redirected by an inline script (`detectScript` in `config.ts`).

## gettext-style API
The **English source string is the message id**. Catalogs: `src/i18n/messages/<es|pt>/<namespace>.json` (`{ "English": "Translation" }`), merged by `messages/<locale>/index.ts`.

```tsx
"use client";
import { useT } from "@/i18n/client";
const t = useT();
t("Request a Demo")                              // plain
t("Updated {date}", { date })                    // placeholders
t.rich("Part of <onda>Onda Software</onda>, built for seed companies.", {
  onda: (c) => <a href={site.ondaUrl}>{c}</a>,   // tags → elements (also <b>, <br/>…)
})
```
- Server code (metadata, server components that get a `locale` prop): `import { getT } from "@/i18n/server"; const t = getT(locale)`.
- Data tables (nav links, post lists, category lists): wrap literals in `msg("…")` (`@/i18n/translate`, identity fn = extraction marker) and call `t(item.label)` at render time.
- Links: use `import Link from "@/i18n/link"` (drop-in for next/link; prefixes the current locale). For raw `<a href="/path">` internal links use `const lh = useLocalizedHref()` → `lh("/path")` (client) or `localizeHref(locale, "/path")` (`@/i18n/config`, server). External URLs, `mailto:`, `tel:`, `#hash` are left untouched.
- **msgids must be plain string literals** (no template `${}`); use `{placeholders}`. One `t()` per sentence/paragraph — never glue translated fragments together (word order differs). Keep JSX entities as real characters in the msgid (`isn't`, not `isn&apos;t`; use `’`/`—` exactly as in the source).
- Don't translate: URLs, brand/product names (SeedSense, Onda Software, Seedway), emails, phone numbers, CSS classes, image `src`. DO translate `alt`, `aria-label`, `title`, placeholders, button labels. (Images/videos themselves are out of scope.)
- Verify: `node scripts/i18n-check.mjs <files…>` (or `npm run i18n:check` for everything). It fails on any msgid missing in es/pt, empty translation, or `{placeholder}`/`<tag>` mismatch.

## Translation style
Natural, professional marketing/software-documentation tone for agribusiness (seed companies, breeders, agronomists). Keep the same register as the English (confident, concise). Spanish → neutral Latin-American Spanish (tú-form in product UI/docs is fine; use **usted-free neutral** phrasing, avoid voseo). Portuguese → Brazilian Portuguese. Keep tone, punctuation intent and length roughly similar; keep `<tags>`/`{placeholders}` identical.

### Glossary (use consistently)
| English | Español | Português (BR) |
|---|---|---|
| trial | ensayo | ensaio |
| seed trial(ing) | ensayos de semillas | ensaios de sementes |
| variety / varieties | variedad / variedades | variedade / variedades |
| evaluation / evaluate | evaluación / evaluar | avaliação / avaliar |
| evaluator | evaluador | avaliador |
| trait | característica (rasgo only if needed) | característica |
| score / grade | puntuación / calificación | pontuação / nota |
| plot | parcela | parcela |
| field | campo | campo |
| task | tarea | tarefa |
| grower / farmer | agricultor | produtor / agricultor |
| supplier | proveedor | fornecedor |
| distributor / dealer | distribuidor | distribuidor |
| rep (sales) | representante | representante |
| sync | sincronizar / sincronización | sincronizar / sincronização |
| catalog | catálogo | catálogo |
| report | informe (reporte acceptable, be consistent: **informe**) | relatório |
| dashboard | panel | painel |
| sign in / log in | iniciar sesión | entrar / fazer login |
| Request a Demo | Solicitar una demo | Solicitar uma demonstração |
| Open App | Abrir app | Abrir app |
| seed company | empresa de semillas | empresa de sementes |
| product development | desarrollo de productos | desenvolvimento de produtos |
| breeding company | empresa de mejoramiento genético | empresa de melhoramento genético |
| read time "4 min read" | "4 min de lectura" | "4 min de leitura" |
