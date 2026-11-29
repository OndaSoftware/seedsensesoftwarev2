"use client";

import {
  FaBolt,
  FaColumns,
  FaFilePdf,
  FaMapMarkerAlt,
} from "react-icons/fa";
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
import { Feature, FeatureGrid } from "@/components/blog/FeatureGrid";
import { useT } from "@/i18n/client";
import { s3Media } from "@/lib/media";

const iconClass = "mr-2 text-secondary";

export default function FieldTrialToSalesPitchPage() {
  const t = useT();
  const tags = {
    b: (c: React.ReactNode) => <strong>{c}</strong>,
    em: (c: React.ReactNode) => <em>{c}</em>,
  };
  return (
    <BlogPostLayout slug="field-trial-to-sales-pitch">
      <ArticleFigure
        src={s3Media("girl-farmer-tablet-field.jpg")}
        alt={t("Agronomist reviewing seed trial data on a tablet in the field")}
        width={1800}
        height={1201}
        priority
      />

      <ArticleP>
        {t("Most seed companies invest enormous resources in field trials — hundreds of plots, dozens of varieties, entire seasons of painstaking work. Yet when the sales team walks into a distributor meeting, they’re often armed with glossy brochures and general claims. The data that could win the deal is buried in a spreadsheet back at the office.")}
      </ArticleP>

      <ArticleP>{t("That disconnect is costing you sales.")}</ArticleP>

      <ArticleP>
        {t.rich("The companies closing the most deals aren’t just running better trials — they’re <b>weaponizing their trial data</b>. They walk into every sales conversation with location-specific performance reports, side-by-side variety comparisons, and yield numbers that speak directly to what each buyer cares about. And with SeedSense, they produce those materials in minutes, not weeks.", tags)}
      </ArticleP>

      <ArticleH2>{t("Why Trial Data Is Your Most Persuasive Sales Tool")}</ArticleH2>

      <ArticleP>
        {t.rich("A sales rep saying “our variety outperforms the competition” is a claim. A sales rep handing over a PDF with actual yield comparisons from trials run 30 miles from the distributor’s territory is <em>evidence</em>.", tags)}
      </ArticleP>

      <ArticleP>
        {t("The difference matters enormously. Distributors and buyers are sophisticated — they’ve heard every claim. What moves them is specificity: data from their region, their crop type, their growing conditions.")}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich("<b>Localized proof beats generic claims</b> — Performance data from nearby trials is far more convincing than broad national averages.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Numbers reduce objections</b> — When you can show germination rates, yield data, and disease resistance scores side by side, price objections shrink.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Comparisons build buyer confidence</b> — Side-by-side variety data helps buyers self-select the right product without feeling pressured.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Real-time results create urgency</b> — When a buyer sees a top-performing variety trending upward across multiple trial sites, they act before inventory runs out.", tags)}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("The Problem: Getting the Data Into the Sales Room")}</ArticleH2>

      <ArticleP>
        {t("Here’s where most seed companies stumble. The data exists — it’s just locked away. Field reps collect it in notebooks or scattered spreadsheets. Researchers compile it weeks after harvest. By the time it reaches the sales team, the season is over or the meeting has already passed.")}
      </ArticleP>

      <ArticleH3>{t("Common Bottlenecks")}</ArticleH3>
      <ArticleList>
        <ArticleItem>
          {t.rich("<b>Siloed spreadsheets</b> — Trial results live in files only the research team can access or interpret.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Manual report formatting</b> — Compiling a distributor-ready report takes hours of copying and pasting.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>No real-time visibility</b> — Sales reps have no way to see which varieties are performing best while the season is still active.", tags)}
        </ArticleItem>
        <ArticleItem>
          {t.rich("<b>Inconsistent data</b> — When field teams record data differently, it’s hard to present results with confidence.", tags)}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("How SeedSense Closes the Gap")}</ArticleH2>

      <ArticleP>
        {t("This is exactly the problem SeedSense was built to solve. The platform connects your field teams, your trial data, and your sales conversations — so performance evidence gets into the right hands at the right moment.")}
      </ArticleP>

      <FeatureGrid>
        <Feature
          title={
            <>
              <FaBolt aria-hidden className={iconClass} />
              {t("Real-Time Field Data")}
            </>
          }
        >
          {t("As field reps evaluate plots, results are captured instantly in SeedSense — not later in a spreadsheet. Sales teams can monitor variety performance while the trial season is still active, so no opportunity is missed.")}
        </Feature>
        <Feature
          title={
            <>
              <FaFilePdf aria-hidden className={iconClass} />
              {t("One-Click Professional Reports")}
            </>
          }
        >
          {t("SeedSense generates clean, shareable PDF reports directly from trial data — no manual formatting required. A rep can pull a polished variety performance summary the morning of a distributor meeting.")}
        </Feature>
        <Feature
          title={
            <>
              <FaColumns aria-hidden className={iconClass} />
              {t("Side-by-Side Variety Comparisons")}
            </>
          }
        >
          {t("Compare multiple varieties across locations, seasons, or treatment groups in seconds. Give buyers the clarity they need to make confident purchasing decisions — and make the right product obvious.")}
        </Feature>
        <Feature
          title={
            <>
              <FaMapMarkerAlt aria-hidden className={iconClass} />
              {t("Location-Specific Results")}
            </>
          }
        >
          {t("Because SeedSense tracks GPS coordinates for every trial, your sales team can present data from plots geographically close to each prospect. That’s the most persuasive kind of proof there is.")}
        </Feature>
      </FeatureGrid>

      <ArticleH2>{t("A Sales Conversation, Transformed")}</ArticleH2>

      <ArticleP>
        {t("Before SeedSense, a rep preparing for a distributor meeting might spend an afternoon digging through spreadsheets, copy-pasting numbers into a presentation, and hoping the data is current. The result is a report that arrives late, looks rough, and may already be out of date.")}
      </ArticleP>

      <ArticleP>{t("With SeedSense, the morning of that same meeting the rep:")}</ArticleP>

      <ArticleList>
        <ArticleItem>{t("Filters trial results by region and target variety")}</ArticleItem>
        <ArticleItem>
          {t("Exports a formatted PDF comparison report in one click")}
        </ArticleItem>
        <ArticleItem>
          {t("Walks in with localized, current, professionally presented performance data")}
        </ArticleItem>
      </ArticleList>

      <ArticleP>
        {t.rich("The conversation shifts from <em>“trust us, it works”</em> to <em>“here’s exactly how it performed 20 miles from your warehouse.”</em>", tags)}
      </ArticleP>

      <ArticleP>{t("That’s the difference between a maybe and a signed order.")}</ArticleP>

      <ArticleH2>{t("Your Trial Data Is a Sales Asset — Treat It Like One")}</ArticleH2>

      <ArticleP>
        {t("Every season your field teams spend running trials, they’re building a library of competitive evidence. The seed companies winning the most distributor and farmer deals have figured out how to use that library. They don’t wait until the end of the season to compile reports. They don’t hand their sales team outdated spreadsheets. They use SeedSense to make sure that the moment trial results come in, they’re ready to close deals.")}
      </ArticleP>

      <ArticleP>
        {t("If your sales team is still walking into meetings without the data your field teams worked all season to collect, it’s time to change that.")}
      </ArticleP>

      <ArticleCta
        text={t("See how SeedSense turns your trial data into your strongest sales tool.")}
        buttonLabel={t("Request a Demo")}
      />
    </BlogPostLayout>
  );
}
