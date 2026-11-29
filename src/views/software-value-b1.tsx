"use client";

import {
  ArticleH2,
  ArticleH3,
  ArticleItem,
  ArticleList,
  ArticleP,
} from "@/components/blog/Article";
import ArticleCta from "@/components/blog/ArticleCta";
import ArticleFigure from "@/components/blog/ArticleFigure";
import BlogPostLayout from "@/components/blog/BlogPostLayout";
import { useT } from "@/i18n/client";
import { s3Media } from "@/lib/media";

export default function SoftwareValuePage() {
  const t = useT();
  const tags = { b: (c: React.ReactNode) => <strong>{c}</strong> };
  return (
    <BlogPostLayout slug="software-value-b1">
      <ArticleFigure
        src={s3Media("mixedlettuce.jpg")}
        alt={t("Mixed lettuce varieties in a seed trial")}
        width={630}
        height={350}
        priority
      />

      <ArticleP>
        {t.rich("We occasionally get asked how our software impacts a seed company’s bottom line. In this article, we want to highlight how <b>SeedSense</b> helps teams get the most value out of their commercial trials. By improving data collection, streamlining collaboration, and delivering real-time insights, SeedSense enables seed companies to move faster and make more informed decisions—leading to greater efficiency and profitability.", tags)}
      </ArticleP>

      <ArticleH2>{t("The Hidden Costs of Outdated Trial Management")}</ArticleH2>

      <ArticleP>
        {t("Many seed companies invest heavily in trial teams, field plots, and research programs, but too often, their data is still tracked in spreadsheets or outdated systems. This creates inefficiencies that slow decision-making and impact profitability.")}
      </ArticleP>

      <ArticleP>
        {t("When trial data is scattered across multiple spreadsheets, email chains, or notebooks, it’s difficult to ensure consistency and accuracy. Trial results might take days or weeks to reach key decision-makers, which means companies may miss opportunities to act quickly on promising varieties.")}
      </ArticleP>

      <ArticleH3>{t("Common Issues with Outdated Systems")}</ArticleH3>
      <ArticleList>
        <ArticleItem>
          {t.rich("<b>Slow Data Sharing</b> — Trial data often sits in spreadsheets until someone compiles and distributes it manually.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Limited Visibility</b> — Research teams at different locations may not have access to each other’s findings.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Data Errors & Inconsistencies</b> — Copying and pasting from multiple spreadsheets increases the risk of mistakes.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Missed Opportunities</b> — If it takes too long to recognize a high-performing variety, competitors could get to market first.", tags)}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("Faster, Smarter Decision-Making with SeedSense")}</ArticleH2>

      <ArticleP>
        {t.rich("SeedSense eliminates these bottlenecks by providing a <b>centralized trial management platform</b> where teams can collect, analyze, and share data in real time. Instead of waiting for reports to be compiled, decision-makers have instant access to field results as they come in.", tags)}
      </ArticleP>

      <ArticleH3>{t("Key Benefits")}</ArticleH3>
      <ArticleList>
        <ArticleItem>
          {t.rich("<b>Instant Data Sharing</b> — Teams can access trial results in real-time, eliminating delays.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Standardized Evaluations</b> — Custom templates ensure consistency across all trials.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>GPS-Enabled Trial Management</b> — Location tracking keeps records of where trials are conducted.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Task Management</b> — Assign and track planting, evaluation, and harvest tasks in one place.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Easy Data Exporting</b> — Reports can be exported to Excel or other formats for further analysis.", tags)}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("Unlocking More Value from Trial Data")}</ArticleH2>

      <ArticleP>
        {t("With SeedSense, trial data isn’t just collected—it’s put to use immediately. Instead of waiting until the end of the season to analyze results, companies can monitor trends as trials progress.")}
      </ArticleP>

      <ArticleH3>{t("How This Impacts the Bottom Line")}</ArticleH3>
      <ArticleList>
        <ArticleItem>
          {t.rich("<b>Identify High-Performing Varieties Sooner</b> — Speed up commercialization decisions.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Quickly Address Underperformers</b> — Save resources by discontinuing weak varieties earlier.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Compare Trials Side-by-Side</b> — See trends across different locations, years, or treatments.", tags)}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("A Smooth Transition from Spreadsheets")}</ArticleH2>

      <ArticleP>
        {t.rich("One concern many companies have when adopting new software is workflow disruption. <b>SeedSense is designed to be easy to use</b>, so teams can transition from spreadsheets without the hassle of learning a complex new system.", tags)}
      </ArticleP>

      <ArticleH3>{t("Seamless Integration")}</ArticleH3>
      <ArticleList>
        <ArticleItem>
          {t("Simple, intuitive interface requires minimal training.")}
        </ArticleItem>
        <ArticleItem>
          {t("Easy import of historical trial data — no lost information.")}
        </ArticleItem>
        <ArticleItem>
          {t("Flexible reporting ensures teams can still work the way they want.")}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("Conclusion")}</ArticleH2>

      <ArticleP>
        {t.rich("SeedSense helps seed companies <b>get more value out of their trialing investments</b> by eliminating delays in data sharing, reducing manual errors, and providing real-time insights. The result? Faster decisions, smarter resource allocation, and stronger financial performance.", tags)}
      </ArticleP>

      <ArticleP>
        {t.rich("If you’re ready to move beyond spreadsheets and give your trial teams a tool that helps them work more efficiently, <b>SeedSense is here to help</b>.", tags)}
      </ArticleP>

      <ArticleCta text={t("Ready to see it in action?")} buttonLabel={t("Request a Demo")} />
    </BlogPostLayout>
  );
}
