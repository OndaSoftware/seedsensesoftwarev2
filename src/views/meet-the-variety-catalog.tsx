"use client";

import {
  ArticleH2,
  ArticleItem,
  ArticleList,
  ArticleP,
} from "@/components/blog/Article";
import ArticleCta from "@/components/blog/ArticleCta";
import ArticleFigure from "@/components/blog/ArticleFigure";
import ArticleVideo from "@/components/blog/ArticleVideo";
import BlogPostLayout from "@/components/blog/BlogPostLayout";
import { Feature, FeatureGrid } from "@/components/blog/FeatureGrid";
import { useT } from "@/i18n/client";
import { s3Media } from "@/lib/media";

export default function MeetTheVarietyCatalogPage() {
  const t = useT();
  return (
    <BlogPostLayout slug="meet-the-variety-catalog">
      <ArticleFigure
        src={s3Media("seed-trial-meeting-room.jpg")}
        alt={t(
          "Seed company team reviewing variety trial results in a meeting room",
        )}
        width={1536}
        height={1024}
        priority
        caption={t("Public image from an example previous ASTA conference.")}
      />

      <ArticleP>
        {t(
          "Most teams come to SeedSense for one reason: they are tired of losing trial data to notebooks, spreadsheets, and camera rolls. Collecting clean data in the field is where the journey starts. But collection alone is only half the value.",
        )}
      </ArticleP>

      <ArticleP>
        {t.rich(
          "The real payoff comes when that data starts answering the question every seed company asks at the end of a season: <b>which varieties should we sell next?</b>",
          { b: (c) => <strong>{c}</strong> },
        )}
      </ArticleP>

      <ArticleP>
        {t.rich(
          "That is exactly what the new <b>Variety Catalog</b> was built for. It takes every trial and evaluation your team has ever recorded and turns it into a living catalog of variety performance, ready to guide your next commercial decision and arm your sales team with proof.",
          { b: (c) => <strong>{c}</strong> },
        )}
      </ArticleP>

      <ArticleH2>{t("Your Trial Data Should Tell You What to Sell")}</ArticleH2>

      <ArticleP>
        {t(
          "Every variety you have ever trialed appears in the catalog with its full track record aggregated automatically. At a glance, each variety card shows total trials, completed evaluations, average score, and average days to maturity, along with its crop, classification, and commercial status.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-catalog-grid.png")}
        alt={t(
          "SeedSense Variety Catalog showing variety cards with total trials, completed evaluations, average score, and average maturity",
        )}
        width={1024}
        height={548}
        caption={t(
          "The Variety Catalog, with aggregated stats for every variety your team has trialed.",
        )}
      />

      <ArticleP>
        {t(
          "No more digging through folders to remember how a numbered line performed two seasons ago. The catalog remembers for you, and a single click on Show History opens the complete story of any variety.",
        )}
      </ArticleP>

      <ArticleH2>
        {t("Find Your Next Product in Seconds, Not Spreadsheets")}
      </ArticleH2>

      <ArticleP>
        {t(
          "A catalog is only useful if you can slice it. Filters let you narrow hundreds of varieties down to the handful that matter for the decision in front of you:",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Crop and classification</b> to focus on a single market, like red bell peppers",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Variety type</b> to separate commercial lines from experimental and screening material",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Minimum trials and completed evaluations</b> to only consider varieties with enough data behind them",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleP>{t("Here is a quick tour of the catalog in action:")}</ArticleP>

      <ArticleVideo
        src={s3Media("variety-catalog-tour.mov")}
        caption={t(
          "Browsing and filtering the Variety Catalog to shortlist candidates.",
        )}
      />

      <ArticleH2>{t("Compare Trialed Varieties Side by Side")}</ArticleH2>

      <ArticleP>
        {t(
          "Shortlisting is step one. Choosing a winner requires a head to head look. Select any two varieties in the catalog and hit Compare Selected.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-catalog-compare-select.png")}
        alt={t("Selecting two varieties in the Variety Catalog for comparison")}
        width={1600}
        height={854}
        caption={t(
          "Selecting two candidates in the catalog for a head to head comparison.",
        )}
      />

      <ArticleP>
        {t(
          "The comparison view lines up both varieties on a single screen: average days to maturity, number of evaluations, and overall score, computed from the same trials your team ran in the field.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-compare-overview.png")}
        alt={t(
          "Side by side comparison of two pepper varieties with days to maturity, evaluations, and average score",
        )}
        width={1600}
        height={861}
        caption={t(
          "Two varieties side by side with average days to maturity, evaluations, and overall score.",
        )}
      />

      <ArticleP>
        {t(
          "Below the summary, Performance vs Check charts show how each variety scored against the check at every trial location, with a toggle for overall score or days to maturity. In the example below, one candidate beat the check at every site while the other consistently fell short. That is a commercial decision made in seconds, backed by data.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-compare-charts.png")}
        alt={t(
          "Performance versus check charts comparing overall scores of two varieties by trial location",
        )}
        width={1600}
        height={859}
        caption={t(
          "Performance vs Check charts showing how each variety scored at every trial location.",
        )}
      />

      <ArticleP>
        {t(
          "And because growing conditions matter, the same filters apply to the whole comparison. Narrow both columns by region, area, zone, grower, or planting and harvest windows to answer very specific questions, like how two lines stack up for a spring desert slot with one particular grower.",
        )}
      </ArticleP>

      <ArticleH2>{t("Evidence Your Sales Team Can Show")}</ArticleH2>

      <ArticleP>
        {t(
          "Numbers close the analysis. Photos and maps close the deal. Every comparison includes the field evaluation photos your team captured during trials, so a buyer can see fruit quality and plant habit from real fields rather than a studio.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-compare-photos.png")}
        alt={t(
          "Field evaluation photos of two pepper varieties shown side by side",
        )}
        width={1800}
        height={969}
        caption={t(
          "Field evaluation photos captured by your team during trials, shown for both varieties.",
        )}
      />

      <ArticleP>
        {t(
          "Trial location maps show exactly where each variety was grown, which makes it easy to prove local performance to a customer who wants results from their own region.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("variety-compare-maps.png")}
        alt={t("Trial location maps for two varieties shown side by side")}
        width={1800}
        height={967}
        caption={t(
          "Trial location maps showing exactly where each variety was grown.",
        )}
      />

      <ArticleP>{t("Watch the full comparison flow here:")}</ArticleP>

      <ArticleVideo
        src={s3Media("variety-comparison-tour.mov")}
        caption={t(
          "Comparing two varieties from summary stats to charts, photos, and trial locations.",
        )}
      />

      <ArticleH2>{t("The Full Story Behind Every Variety")}</ArticleH2>

      <ArticleP>
        {t(
          "Charts, photos, and maps are only part of what the catalog keeps for each variety. Open any variety and you also get:",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Variety notes:</b> document important remarks on each variety and mention teammates, so observations stay attached to the line instead of scattered across emails and notebooks",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Trial history summary:</b> a year by year record of every trial, with planting and harvest dates, scores, and the pros, cons, and conclusions your team recorded",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Trait results:</b> the distribution of evaluation responses for every trait, shown as pie or bar charts, covering both rating scales and open text answers",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>PDF export:</b> share a complete variety summary, including score charts, trait results, photos, remarks, trial history, and locations, with anyone in one click",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleH2>{t("What This Means for Your Team")}</ArticleH2>

      <FeatureGrid>
        <Feature title={t("Faster Commercial Decisions")}>
          {t(
            "Aggregated scores, maturity, and trial counts surface your strongest candidates without a single spreadsheet",
          )}
        </Feature>
        <Feature title={t("Answers for Specific Slots")}>
          {t(
            "Filter by region, grower, and planting or harvest windows to match varieties to the exact program a customer needs",
          )}
        </Feature>
        <Feature title={t("Proof in the Pitch")}>
          {t(
            "Walk into a sales meeting with charts against the check, field photos, and local trial maps instead of claims",
          )}
        </Feature>
        <Feature title={t("One Source of Truth")}>
          {t(
            "Every number traces back to trials and evaluations your own team recorded in the field with SeedSense",
          )}
        </Feature>
      </FeatureGrid>

      <ArticleP>
        {t(
          "Data collection gets your trial results out of the field. The Variety Catalog puts them to work, helping you pick the right products and giving your sales team the evidence to sell them. That is the difference between software that stores data and software that grows revenue.",
        )}
      </ArticleP>

      <ArticleCta
        text={t("Ready to turn your trial data into your next sale?")}
        buttonLabel={t("See How It Works")}
      />
    </BlogPostLayout>
  );
}
