import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { I18nProvider } from "@/i18n/client";
import { detectScript, localeHtmlLang, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { site } from "@/lib/site";
import "../app/globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "WONK"],
});

/**
 * The marketing site's root document, shared by the English tree (/…) and the
 * localized trees (/es/…, /pt/…). Only the English tree carries the language
 * auto-detect script: it is the entry point visitors land on.
 */
export default function SiteRoot({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={localeHtmlLang[locale]}
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <head>
        {locale === "en" && <script dangerouslySetInnerHTML={{ __html: detectScript }} />}
      </head>
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} messages={getMessages(locale)}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </I18nProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${site.gaId}');
          `}
        </Script>
      </body>
    </html>
  );
}
