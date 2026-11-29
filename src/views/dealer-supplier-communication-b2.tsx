"use client";

import {
  ArticleH2,
  ArticleItem,
  ArticleList,
  ArticleP,
  Testimonial,
} from "@/components/blog/Article";
import ArticleCta from "@/components/blog/ArticleCta";
import ArticleFigure from "@/components/blog/ArticleFigure";
import BlogPostLayout from "@/components/blog/BlogPostLayout";
import { Feature, FeatureGrid } from "@/components/blog/FeatureGrid";
import { useT } from "@/i18n/client";
import { s3Media } from "@/lib/media";

export default function DealerSupplierCommunicationPage() {
  const t = useT();
  return (
    <BlogPostLayout slug="dealer-supplier-communication-b2">
      <ArticleFigure
        src={s3Media("smallplots3.jpg")}
        alt={t("Seed trial plots viewed from above")}
        width={800}
        height={500}
        priority
      />

      <ArticleP>
        {t("In our conversations with seed supplier companies — from solo breeders to global producers — one frustration keeps surfacing:")}{" "}
        <strong>
          {t("“We never get the trial data from our dealer’s product development teams.”")}
        </strong>
      </ArticleP>

      <ArticleP>
        {t("But here’s the twist: it’s not that seed dealers are withholding information. As one product manager told us:")}{" "}
        <em>
          {t("“Our distributors want to share results, but they’re stuck using spreadsheets and emails. By the time we get any data, it’s outdated or incomplete.”")}
        </em>
      </ArticleP>

      <ArticleH2>{t("Why Traditional Methods Fail")}</ArticleH2>

      <ArticleP>{t("The current process often looks like this:")}</ArticleP>
      <ArticleList>
        <ArticleItem>
          {t("Dealer PD teams snap phone photos (if they remember)")}
        </ArticleItem>
        <ArticleItem>
          {t("Trial notes are taken on paper or in spreadsheets")}
        </ArticleItem>
        <ArticleItem>
          {t("Suppliers piece together Excel sheets from multiple sources")}
        </ArticleItem>
        <ArticleItem>{t("Weeks pass before anyone sees the full picture")}</ArticleItem>
      </ArticleList>

      <ArticleP>
        {t("This fragmented workflow means valuable performance data gets trapped in silos — or lost entirely before it reaches the people who need it most.")}
      </ArticleP>

      <ArticleH2>{t("How SeedSense Changes the Game")}</ArticleH2>

      <ArticleP>
        {t("We built SeedSense to solve these exact pain points. Here’s what the platform enables across the supplier-dealer relationship:")}
      </ArticleP>

      <FeatureGrid>
        <Feature title={t("Field-Ready Data Capture")}>
          {t("Distributors can record trial evaluations directly in the field from any device")}
        </Feature>
        <Feature title={t("Instant Trial Updates")}>
          {t("Automatically share GPS-mapped trial locations with suppliers the moment planting is complete")}
        </Feature>
        <Feature title={t("Real-Time Evaluation Sharing")}>
          {t("Suppliers receive standardized PDF reports with one click immediately after field assessments")}
        </Feature>
        <Feature title={t("Auto-Generated Reports")}>
          {t("Standardized reports eliminate manual compilation and reduce errors")}
        </Feature>
        <Feature title={t("Real-Time Monitoring")}>
          {t("Track trial progress across multiple locations from any device")}
        </Feature>
        <Feature
          title={
            <>
              {t("Custom Data Exports")}{" "}
              <span className="ml-1 text-[0.75rem] font-normal opacity-70">
                {t("(Coming Soon)")}
              </span>
            </>
          }
        >
          {t("Filter and share specific variety performance data across regions directly with breeding teams")}
        </Feature>
      </FeatureGrid>

      <Testimonial author={t("— Donavin Buck, Sales and Product Development, Seedway")}>
        {t("“With SeedSense, our suppliers get trial updates as fast as we do. No more asking for photos or deciphering handwritten notes months after we wrapped up the season.”")}
      </Testimonial>

      <ArticleH2>{t("What This Means for Your Team")}</ArticleH2>

      <ArticleList>
        <ArticleItem>
          {t("Reclaim 10–15 hours/week previously spent compiling reports")}
        </ArticleItem>
        <ArticleItem>
          {t("Compare variety performance across regions in real-time")}
        </ArticleItem>
        <ArticleItem>
          {t("Strengthen relationships through transparent data sharing")}
        </ArticleItem>
        <ArticleItem>
          {t("Identify winning varieties weeks or months faster than competitors")}
        </ArticleItem>
      </ArticleList>

      <ArticleCta
        text={t("Ready to turn trial chaos into clear insights?")}
        buttonLabel={t("See How It Works")}
      />
    </BlogPostLayout>
  );
}
