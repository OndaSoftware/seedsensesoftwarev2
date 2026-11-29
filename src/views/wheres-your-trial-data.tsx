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

export default function WheresYourTrialDataPage() {
  const t = useT();
  const b = (c: React.ReactNode) => <strong>{c}</strong>;
  return (
    <BlogPostLayout slug="wheres-your-trial-data">
      <ArticleFigure
        src={s3Media("pic02new.jpg")}
        alt={t("Seed trial field data collection")}
        width={612}
        height={408}
        priority
      />

      <ArticleP>
        {t(
          "Seed companies invest enormous resources in trials — labor, land, inputs, and expertise. But too often, the insights from those trials never fully reach the teams that need them. Data ends up scattered across personal spreadsheets, email threads, and field notebooks, making it nearly impossible to see the complete picture.",
        )}
      </ArticleP>

      <ArticleH2>
        {t("The Problem: Trial Data That's Out of Sight and Out of Mind")}
      </ArticleH2>

      <ArticleP>
        {t(
          "Picture a spinach trial running across three locations with separate regional teams. Team A has their evaluations in a local spreadsheet. Team B emailed results to a product manager who's traveling. Team C posted photos in a group chat. When it's time to make a variety decision, no one has the full story — and a promising variety could slip through the cracks.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Missed Opportunities</b> — A promising variety's traits go unnoticed because the trial wasn't tracked or shared properly.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Wasted Resources</b> — Time, money, and effort go into trials that end up as unused data on a spreadsheet, never informing decisions.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Slow Decisions</b> — Without a clear view of all trial data, selecting top varieties drags on, delaying commercialization.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("SeedSense: Your Single Source of Truth")}</ArticleH2>

      <ArticleP>
        {t(
          "SeedSense gives your entire organization one place where all trial data lives — updated in real time, accessible from any device, and organized for action.",
        )}
      </ArticleP>

      <FeatureGrid>
        <Feature title={t("Centralized Storage")}>
          {t(
            "All trial records, evaluations, GPS data, and photos stored in one platform — no more hunting across folders and inboxes",
          )}
        </Feature>
        <Feature title={t("Real-Time Updates")}>
          {t(
            "Field teams log data directly from their device and it's instantly visible to the entire organization",
          )}
        </Feature>
        <Feature title={t("Organized for Action")}>
          {t(
            "Filter by variety, location, season, or team to find exactly what you need when you need it",
          )}
        </Feature>
        <Feature title={t("Cloud Access")}>
          {t(
            "Access your complete trial history from any device — office, field, or on the road",
          )}
        </Feature>
      </FeatureGrid>

      <ArticleH2>{t("Teamwork Without the Headaches")}</ArticleH2>

      <ArticleP>
        {t(
          "Centralized data isn't just about storage — it's about enabling your team to work together effectively, even across locations and time zones.",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Task Assignments</b> — Assign planting, evaluation, and harvest tasks to team members and track completion in one place.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Shareable Reports</b> — Generate and share trial summaries instantly with suppliers, internal teams, or growers.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Cloud Access</b> — Everyone on the team sees the same data, eliminating version conflicts and missed updates.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>
        {t("The Payoff: Faster Decisions, Better Varieties")}
      </ArticleH2>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Speed</b> — Make variety decisions weeks faster when all data is visible in one place.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Accuracy</b> — Reduce errors from manual data transfer and ensure every evaluation gets recorded.",
            { b },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Impact</b> — Get more value from every trial dollar invested by ensuring insights actually reach decision-makers.",
            { b },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("Stop Chasing Data. Start Using It.")}</ArticleH2>

      <ArticleP>
        {t(
          "The best trial programs aren't the ones with the most data — they're the ones that can actually find and use it. SeedSense makes sure every piece of field intelligence gets captured, organized, and put to work.",
        )}
      </ArticleP>

      <ArticleCta
        text={t("Ready to centralize your trial data?")}
        buttonLabel={t("Request a Demo")}
      />
    </BlogPostLayout>
  );
}
