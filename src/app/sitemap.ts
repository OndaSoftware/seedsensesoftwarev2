import type { MetadataRoute } from "next";
import { locales, localizeHref } from "@/i18n/config";
import { site } from "@/lib/site";
import { siteRoutes, type SiteRouteKey } from "@/views/routes";

export const dynamic = "force-static";

const priorities: Partial<Record<SiteRouteKey, { changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }>> = {
  home: { changeFrequency: "monthly", priority: 1 },
  benefits: { changeFrequency: "monthly", priority: 0.8 },
  about: { changeFrequency: "monthly", priority: 0.8 },
  "all-blogs": { changeFrequency: "weekly", priority: 0.7 },
};

/** Every marketing page in every language, each entry listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(siteRoutes) as SiteRouteKey[]).flatMap((key) => {
    const { path } = siteRoutes[key];
    const languages = Object.fromEntries(
      locales.map((l) => [l === "pt" ? "pt-BR" : l, `${site.url}${localizeHref(l, path)}`]),
    );
    return locales.map((locale) => ({
      url: `${site.url}${localizeHref(locale, path)}`.replace(/(?<!:)\/\/+$/, "/"),
      alternates: { languages },
      ...(priorities[key] ?? { changeFrequency: "yearly" as const, priority: 0.6 }),
    }));
  });
}
