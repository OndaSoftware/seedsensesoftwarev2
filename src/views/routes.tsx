import type { Metadata } from "next";
import type { ComponentType } from "react";
import { site } from "@/lib/site";
import { localeHtmlLang, localeOgLocale, locales, localizeHref, type Locale } from "@/i18n/config";
import { msg } from "@/i18n/translate";
import { getT } from "@/i18n/server";
import AboutView from "@/views/about";
import AllBlogsView from "@/views/all-blogs";
import AutomatedReportsView from "@/views/automated-reports";
import BenefitsView from "@/views/benefits";
import DealerSupplierCommunicationB2View from "@/views/dealer-supplier-communication-b2";
import EvaluateMultipleView from "@/views/evaluate-multiple";
import FieldTrialToSalesPitchView from "@/views/field-trial-to-sales-pitch";
import MeetTheVarietyCatalogView from "@/views/meet-the-variety-catalog";
import SeedsenseSpanishPortView from "@/views/seedsense-spanish-port";
import SoftwareValueB1View from "@/views/software-value-b1";
import WheresYourTrialDataView from "@/views/wheres-your-trial-data";
import HomeView from "@/views/home";

type Route = { path: string; View: ComponentType; title: string; description: string };

/**
 * Every marketing-site page: its path (English URL), its view, and its SEO copy.
 * Titles/descriptions are wrapped in msg() so they are extracted for translation.
 */
export const siteRoutes = {
  "about": {
    path: "/about/",
    View: AboutView,
    title: msg("Who We Are - SeedSense"),
    description: msg("SeedSense is part of Onda Software. Our mission is simplifying seed trialing for smarter business decisions."),
  },
  "all-blogs": {
    path: "/all-blogs/",
    View: AllBlogsView,
    title: msg("Insights & Updates - SeedSense"),
    description: msg("Explore our latest blog posts on SeedSense, providing insights and updates on seed trial management."),
  },
  "automated-reports": {
    path: "/automated-reports/",
    View: AutomatedReportsView,
    title: msg("Automated Reports: Simplify Your Seed Trials with SeedSense"),
    description: msg("Discover how SeedSense's automated report-building simplifies seed trials with instant trial maps and evaluation reports, emailed as PDF links."),
  },
  "benefits": {
    path: "/benefits/",
    View: BenefitsView,
    title: msg("Why SeedSense? - SeedSense"),
    description: msg("See how SeedSense helps product developers, partner companies and growers, and sales managers run better seed trials."),
  },
  "dealer-supplier-communication-b2": {
    path: "/dealer-supplier-communication-b2/",
    View: DealerSupplierCommunicationB2View,
    title: msg("Bridging the Seed Trial Communication Gap | SeedSense"),
    description: msg("Discover how SeedSense helps distributors and suppliers collaborate effectively through automated trial reporting and real-time data sharing."),
  },
  "evaluate-multiple": {
    path: "/evaluate-multiple/",
    View: EvaluateMultipleView,
    title: msg("Batch Evaluate: Faster Field Evaluations, Built Around How Ground Teams Work | SeedSense"),
    description: msg("Batch Evaluate introduces a table-based interface in SeedSense that lets field teams evaluate trial varieties row by row or pin traits for fast comparative scoring."),
  },
  "field-trial-to-sales-pitch": {
    path: "/field-trial-to-sales-pitch/",
    View: FieldTrialToSalesPitchView,
    title: msg("From Field Trial to Sales Pitch: How to Turn Performance Data into Deals | SeedSense"),
    description: msg("Your best salespeople aren't closing deals with brochures — they're closing them with proof. Learn how to turn your seed trial data into your most powerful sales tool with SeedSense."),
  },
  "meet-the-variety-catalog": {
    path: "/meet-the-variety-catalog/",
    View: MeetTheVarietyCatalogView,
    title: msg("Meet the Variety Catalog: Find Your Next Winning Variety in Your Trial Data | SeedSense"),
    description: msg("The new SeedSense Variety Catalog turns seasons of trial data into clear answers about which varieties to sell, with powerful filters and side by side comparisons."),
  },
  "seedsense-spanish-port": {
    path: "/seedsense-spanish-port/",
    View: SeedsenseSpanishPortView,
    title: msg("SeedSense in English, Spanish, and Portuguese | SeedSense"),
    description: msg("Learn how SeedSense's multilingual support empowers product development teams to manage trials seamlessly in their native language."),
  },
  "software-value-b1": {
    path: "/software-value-b1/",
    View: SoftwareValueB1View,
    title: msg("How SeedSense Boosts Profitability for Seed Companies | SeedSense"),
    description: msg("Discover how SeedSense's trial management software increases profitability through real-time data, reduced errors, and faster commercialization decisions for seed companies."),
  },
  "wheres-your-trial-data": {
    path: "/wheres-your-trial-data/",
    View: WheresYourTrialDataView,
    title: msg("Where's Your Trial Data? How to Keep It All in One Place | SeedSense"),
    description: msg("Discover how centralizing your trial data prevents lost insights and drives smarter decisions for your seed company."),
  },
  "home": {
    path: "/",
    View: HomeView,
    title: msg("SeedSense by Onda"),
    description: msg("SeedSense by Onda - A modern software platform to streamline seed trialing data for large and small seed companies."),
  },
} satisfies Record<string, Route>;

export type SiteRouteKey = keyof typeof siteRoutes;

/** Path segments (without locale) used under /es and /pt, e.g. ["about"]. */
export function slugForKey(key: SiteRouteKey): string[] {
  const p = siteRoutes[key].path;
  return p === "/" ? [] : p.split("/").filter(Boolean);
}

export function keyForSlug(slug: string[] | undefined): SiteRouteKey | undefined {
  const joined = "/" + (slug ?? []).join("/") + ((slug ?? []).length ? "/" : "");
  return (Object.keys(siteRoutes) as SiteRouteKey[]).find((k) => siteRoutes[k].path === joined);
}

/** Localized <title>/<description>, canonical URL and hreflang alternates. */
export function routeMetadata(key: SiteRouteKey, locale: Locale): Metadata {
  const t = getT(locale);
  const route = siteRoutes[key];
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l === "pt" ? "pt-BR" : l] = localizeHref(l, route.path);
  languages["x-default"] = route.path;
  return {
    title: t(route.title),
    description: t(route.description),
    alternates: { canonical: localizeHref(locale, route.path), languages },
    openGraph: { siteName: site.name, type: "website", locale: localeOgLocale[locale] },
  };
}

export { localeHtmlLang };
