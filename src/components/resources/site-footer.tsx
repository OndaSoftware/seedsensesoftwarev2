"use client";

import { useT } from "@/i18n/client";
import Link from "@/i18n/link";
import { SUPPORT_EMAIL } from "@/lib/resources/site";

export function SiteFooter() {
  const t = useT();
  return (
    <footer className="border-t border-border bg-brand-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {t("© {year} SeedSense. Guides for trial teams in the field.", {
            year: new Date().getFullYear(),
          })}
        </p>

        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/resources" className="touch-target hover:text-foreground">
            {t("All topics")}
          </Link>
          <Link href="/resources/contact" className="touch-target hover:text-foreground">
            {t("Contact support")}
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="touch-target hover:text-foreground">
            {SUPPORT_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
