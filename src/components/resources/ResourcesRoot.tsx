import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";

import { SearchProvider } from "@/components/resources/search/search-provider";
import { SiteFooter } from "@/components/resources/site-footer";
import { SiteHeader } from "@/components/resources/site-header";
import { ThemeProvider } from "@/components/resources/theme-provider";
import { I18nProvider } from "@/i18n/client";
import { detectScript, localeHtmlLang, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getCategoriesWithArticles } from "@/lib/resources/content";
import { buildSearchIndex } from "@/lib/resources/search-index";

import "../../app/(resources)/resources.css";

/**
 * The help center's root document, shared by the English tree
 * (src/app/(resources) → /resources/…) and the localized trees
 * (src/app/[locale]/(resources) → /es/resources/…, /pt/resources/…).
 *
 * The help center is a *separate document* from the marketing site, not a
 * nested section of it. That is deliberate and load-bearing: both are Tailwind
 * v4 apps that define the same theme token names — `--color-primary`,
 * `--color-secondary`, `--color-accent`, `--font-sans` — with different values.
 * Sharing one document would mean one palette silently overwriting the other.
 * Route groups let each carry its own <html>/<body>, so `resources.css` is only
 * ever loaded here and `globals.css` only by SiteRoot. Crossing between the two
 * is a full page load, which is right for two sites sharing one domain.
 *
 * Only the English tree carries the language auto-detect script: it is the
 * entry point customers' shared links land on.
 */

/**
 * The same pairing the marketing site uses in SiteRoot — Inter for text,
 * Fraunces for headings. They must not drift apart, or crossing from a landing
 * page into the help center visibly changes typeface. Fraunces carries the same
 * axes so `resources.css` can apply the identical opsz 18 / WONK 0 lock.
 */
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "WONK"],
});

export default function ResourcesRoot({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const categories = getCategoriesWithArticles(locale);
  const searchDocuments = buildSearchIndex(locale);

  return (
    <html
      lang={localeHtmlLang[locale]}
      // next-themes writes the class on <html> before paint; without this React
      // warns about the server/client mismatch it deliberately creates.
      suppressHydrationWarning
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        {locale === "en" && <script dangerouslySetInnerHTML={{ __html: detectScript }} />}
      </head>
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} messages={getMessages(locale)}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <SearchProvider documents={searchDocuments}>
              <SiteHeader categories={categories} />
              <main className="flex-1">{children}</main>
              <SiteFooter />
            </SearchProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
