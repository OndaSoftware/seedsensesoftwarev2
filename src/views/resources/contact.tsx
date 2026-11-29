import { Mail, MessageSquare } from "lucide-react";

import { Breadcrumbs } from "@/components/resources/breadcrumbs";
import { Button } from "@/components/resources/ui/button";
import type { Locale } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { SUPPORT_EMAIL, SUPPORT_RESPONSE_TIME } from "@/lib/resources/site";

export function ContactView({ locale }: { locale: Locale }) {
  const t = getT(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Breadcrumbs items={[{ label: t("Contact support") }]} />

      <h1 className="mt-4 text-3xl font-semibold tracking-tight">
        {t("Contact support")}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        {t(
          "If a guide did not answer your question, write to us. We reply within {time}.",
          { time: t(SUPPORT_RESPONSE_TIME) },
        )}
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Mail className="size-4.5 text-brand-link" aria-hidden />
          {t("Email us")}
        </h2>
        <p className="mt-2 text-muted-foreground">
          <a
            className="text-brand-link underline underline-offset-2"
            href={`mailto:${SUPPORT_EMAIL}`}
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
        <Button asChild size="lg" className="touch-target mt-5">
          <a href={`mailto:${SUPPORT_EMAIL}`}>{t("Open your mail app")}</a>
        </Button>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-brand-canvas p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <MessageSquare className="size-4.5 text-brand-link" aria-hidden />
          {t("What to include")}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {t("These four things let us reproduce almost any problem on the first reply:")}
        </p>
        <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>{t("The trial or variety name you were working on.")}</li>
          <li>{t("What you expected to happen, and what happened instead.")}</li>
          <li>
            {t(
              "Whether the device was online or offline at the time, and whether the trial shows as synced.",
            )}
          </li>
          <li>{t("The device and app version, from Settings.")}</li>
        </ul>
      </div>
    </div>
  );
}
