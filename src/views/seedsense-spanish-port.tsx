"use client";

import {
  ArticleH2,
  ArticleItem,
  ArticleList,
  ArticleP,
} from "@/components/blog/Article";
import ArticleCta from "@/components/blog/ArticleCta";
import ArticleFigure from "@/components/blog/ArticleFigure";
import BlogPostLayout from "@/components/blog/BlogPostLayout";
import { Feature, FeatureGrid } from "@/components/blog/FeatureGrid";
import { useT } from "@/i18n/client";
import { s3Media } from "@/lib/media";

export default function SeedsenseSpanishPortPage() {
  const t = useT();
  const b = (c: React.ReactNode) => <strong>{c}</strong>;
  return (
    <BlogPostLayout slug="seedsense-spanish-port">
      <ArticleFigure
        src={s3Media("pic03new.jpg")}
        alt={t("Global seed trial teams in the field")}
        width={612}
        height={408}
        priority
      />

      <ArticleP>
        {t(
          "Product development teams at vegetable seed companies drive trial innovation — but language barriers can disrupt global workflows. When your field evaluators in Mexico, Brazil, or Spain are working in English-only software, small misunderstandings become costly errors. SeedSense was built to solve this.",
        )}
      </ArticleP>

      <ArticleH2>
        {t("The Challenge: English-Only Software Slows Teams")}
      </ArticleH2>

      <ArticleP>
        {t(
          "For teams where English isn't the primary language, navigating an English-only platform creates constant friction. Translating field terminology on the fly, misreading evaluation options, or incorrectly entering data all introduce risk into your trial program. The result: unreliable data and frustrated teams.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t(
            "Field evaluators second-guess terminology instead of focusing on the crop",
          )}
        </ArticleItem>
        <ArticleItem>
          {t(
            "Data entry errors increase when working in a non-native language",
          )}
        </ArticleItem>
        <ArticleItem>
          {t(
            "Onboarding new team members takes longer when the interface isn't intuitive",
          )}
        </ArticleItem>
        <ArticleItem>
          {t(
            "Collaboration across language-diverse regions becomes fragmented",
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>
        {t("SeedSense: Built for Product Development in Any Language")}
      </ArticleH2>

      <ArticleP>
        {t(
          "SeedSense is fully available in English, Spanish, and Portuguese — so every member of your product development team can work confidently in the language they know best.",
        )}
      </ArticleP>

      <FeatureGrid>
        <Feature title={t("Tasks")}>
          {t(
            "Assign and track planting, evaluation, and harvest tasks with field names and instructions in your team's native language",
          )}
        </Feature>
        <Feature title={t("Trial Input")}>
          {t(
            "Enter trial details with fully translated fields — no guessing what a label means in the field",
          )}
        </Feature>
        <Feature title={t("Evaluations")}>
          {t(
            "Log trait scores and field observations using familiar, translated terminology for your region",
          )}
        </Feature>
        <Feature title={t("Reports")}>
          {t(
            "Generate automated reports in the user's preferred language — ready to share with local stakeholders",
          )}
        </Feature>
      </FeatureGrid>

      <ArticleH2>{t("The Impact: Efficient, Unified Teams")}</ArticleH2>

      <ArticleP>
        {t(
          "When your software speaks your team's language, everything moves faster and with greater accuracy. Multilingual support isn't just a convenience — it's a competitive advantage for seed companies operating across borders.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Fewer Data Errors</b> — Teams working in their native language make fewer input mistakes.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Faster Onboarding</b> — New team members get up to speed quickly when the platform feels natural to them.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Better Collaboration</b> — Regional teams share data on a common platform while each working in their preferred language.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Global Reach</b> — Scale your trial program across Latin America, Europe, and beyond without language as a barrier.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleCta
        text={t("See SeedSense in your language.")}
        buttonLabel={t("Request a Demo")}
      />
    </BlogPostLayout>
  );
}
