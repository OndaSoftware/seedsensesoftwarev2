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

export default function AutomatedReportsPage() {
  const t = useT();
  const b = (c: React.ReactNode) => <strong>{c}</strong>;
  return (
    <BlogPostLayout slug="automated-reports">
      <ArticleFigure
        src={s3Media("pic01new.jpg")}
        alt={t("Seed trial evaluation and reporting")}
        width={612}
        height={409}
        priority
      />

      <ArticleP>
        {t(
          "Seed trials drive innovation in the agricultural industry, but converting raw field data into shareable, meaningful reports consumes a significant amount of time. The typical manual workflow involves spreadsheets copied into Word documents, reformatted for different stakeholders, and stuffed into bulky email attachments — a process that slows everything down.",
        )}
      </ArticleP>

      <ArticleH2>
        {t("The Reporting Grind: Why It's Holding You Back")}
      </ArticleH2>

      <ArticleP>
        {t(
          "Consider a typical lettuce trial season: your team has collected weeks of evaluation data across multiple locations. Now you need to send performance summaries to suppliers, maps to your farmers, and detailed breakdowns to your internal team. With manual processes, that means hours of reformatting before anyone sees results.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Time Drain</b> — Formatting and emailing reports steals hours from trial analysis or planning next season.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Data Mishaps</b> — Copy-pasting risks introducing errors or sending the wrong version to the wrong person.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Slow Sharing</b> — Delayed reports slow down stakeholder decisions and reduce the value of your trial data.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("SeedSense: Automated Reports, One Click Away")}</ArticleH2>

      <ArticleP>
        {t(
          "SeedSense eliminates the reporting burden entirely. The moment your team finishes an evaluation, reports are ready to share — automatically formatted and tailored for each stakeholder.",
        )}
      </ArticleP>

      <FeatureGrid>
        <Feature title={t("One-Click Report Generation")}>
          {t(
            "Turn trial evaluations into polished reports instantly, without any manual formatting",
          )}
        </Feature>
        <Feature title={t("Tailored Stakeholder Reports")}>
          {t(
            "Customize report content for suppliers, farmers, and internal teams — each gets exactly what they need",
          )}
        </Feature>
        <Feature title={t("Email as PDF Links")}>
          {t(
            "Share reports via clean email links instead of heavy attachments — always the latest version",
          )}
        </Feature>
        <Feature title={t("Cloud-Based Access")}>
          {t(
            "Reports are stored in the cloud and accessible from any device, any time",
          )}
        </Feature>
      </FeatureGrid>

      <ArticleH2>{t("Empowering Your Stakeholders")}</ArticleH2>

      <ArticleP>
        {t(
          "The right report in the right hands at the right time creates better outcomes for everyone in the value chain.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Suppliers</b> receive concise performance reports highlighting variety results across your trial network.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Farmers</b> get full trial maps and evaluation summaries tailored to their plots.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Internal teams</b> access detailed, cross-location reports instantly — no waiting on someone to compile them.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("The Impact: Faster, Smarter Trials")}</ArticleH2>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Save Hours</b> — Eliminate manual report compilation and reclaim time for higher-value work.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Boost Accuracy</b> — Automated reports eliminate the copy-paste errors that plague manual workflows.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Speed Up Decisions</b> — When stakeholders receive data faster, commercialization decisions happen sooner.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleCta
        text={t("See automated reporting in action.")}
        buttonLabel={t("Request a Demo")}
      />
    </BlogPostLayout>
  );
}
