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

export default function EvaluateMultiplePage() {
  const t = useT();
  return (
    <BlogPostLayout slug="evaluate-multiple">
      <ArticleFigure
        src={s3Media("evaluate-multiple-field.png")}
        alt={t(
          "Commercial onion trial plots in the field ready for evaluation",
        )}
        width={768}
        height={1024}
        priority
        className="mx-auto max-w-md"
        imageClassName="max-h-[400px] object-cover object-center"
        caption={t(
          "Extensive field trials require an evaluation workflow that moves as fast as teams can walk the plots.",
        )}
      />

      <ArticleP>
        {t(
          "When you run commercial trials with dozens of varieties across extensive field plots, time on the ground is precious. Maturity windows are tight, field conditions change quickly, and daylight slips away. Every extra minute spent tapping through mobile menus is time taken away from observing crops.",
        )}
      </ArticleP>

      <ArticleP>
        {t(
          "Recently, our partners on the product development team at Seedway shared clear feedback with us: for long trials, evaluating varieties one by one was taking too much time.",
        )}
      </ArticleP>

      <ArticleP>
        {t(
          "In a standard mobile trial app, recording an evaluation means opening a variety, scrolling down through multiple sections, entering scores, saving, returning to the list, and repeating that entire sequence for every single entry. On a trial with 40 or 80 varieties, that process adds up to hundreds of taps and constant screen reloads.",
        )}
      </ArticleP>

      <ArticleP>
        {t(
          "Even more importantly, a rigid linear flow forces every evaluator into the exact same routine. In reality, product developers do not all evaluate crops the same way.",
        )}
      </ArticleP>

      <ArticleP>
        {t.rich(
          "To solve this bottleneck, we introduced <b>Batch Evaluate</b> (labeled Evaluate Multiple in the app). It is a table-like evaluation interface built directly into SeedSense, designed to speed up data collection by giving ground teams complete autonomy over how they evaluate.",
          { b: (c) => <strong>{c}</strong> },
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("evaluate-multiple-table.png")}
        alt={t(
          "SeedSense Batch Evaluate table showing varieties, scores, evaluation grades, maturity dates, and photos in one view",
        )}
        width={1024}
        height={545}
        caption={t(
          "Batch Evaluate brings all trial varieties into a single table view for fast, flexible scoring.",
        )}
      />

      <ArticleH2>{t("Autonomy on the Ground")}</ArticleH2>

      <ArticleP>
        {t(
          "The main goal of Batch Evaluate is to provide speed without sacrificing data quality. By presenting the entire trial in a clean, responsive table, evaluators can work according to their own personal habits:",
        )}
      </ArticleP>

      <ArticleList>
        <ArticleItem>
          {t.rich(
            "<b>Row by row for complete variety evaluations:</b> Evaluators who prefer assessing each variety as a whole package can work across the row. They assign a score, select an evaluation grade, pick the maturity date, upload photos, and type observations before moving to the next row.",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
        <ArticleItem>
          {t.rich(
            "<b>Trait by trait for comparative screening:</b> Evaluators who walk a field focusing on a single characteristic across all plots can pin that trait column to the front. The pinned column stays fixed in view while scrolling, so the evaluator can walk the entire trial and score that single trait across every variety without ever leaving the screen.",
            { b: (c) => <strong>{c}</strong> },
          )}
        </ArticleItem>
      </ArticleList>

      <ArticleP>
        {t(
          "Commercial trials often measure numerous crop-specific traits, such as wall thickness, fruit firmness, color rating, or disease resistance. To make comparative screening effortless across wide tables, every column header includes an intuitive pin toggle. Evaluators can pin the planting number and variety name on the left, or freeze a specific trait column to keep key reference points anchored in view as they scroll.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("evaluate-multiple-pinned.png")}
        alt={t("Pinned trait column in the Batch Evaluate interface")}
        width={1024}
        height={557}
        caption={t(
          "Pinning a column keeps key traits or variety names anchored in view as you scroll horizontally.",
        )}
      />

      <ArticleP>
        {t(
          "Having a table layout with multiple variables visible at the same time also mitigates the subjectivity of field evaluations. When scoring varieties one by one across separate screens, an evaluator’s mental grading baseline often drifts over the course of an afternoon. With all rows and key variables lined up side by side, product developers can benchmark ratings across entries while looking directly at the plants. Comparing the field and the data in a single view keeps evaluations calibrated, objective, and consistent.",
        )}
      </ArticleP>

      <ArticleH2>{t("Add Photos Without Losing Your Place")}</ArticleH2>

      <ArticleP>
        {t(
          "Field photos provide the visual proof that helps seed suppliers and growers make purchasing decisions months down the road. In traditional workflows, taking photos often pulls the user away from their data sheet.",
        )}
      </ArticleP>

      <ArticleFigure
        src={s3Media("evaluate-multiple-photos.png")}
        alt={t("In-line photo capture modal in Batch Evaluate")}
        width={1024}
        height={553}
        caption={t(
          "A compact modal lets evaluators snap and manage variety photos directly from the table.",
        )}
      />

      <ArticleP>
        {t(
          "With Batch Evaluate, each row includes a dedicated photo cell. Tapping it opens a streamlined modal where evaluators can capture new photos or replace images. Once finished, tapping Done returns the user instantly to their current row with zero lost context.",
        )}
      </ArticleP>

      <ArticleH2>{t("See the Feature in Action")}</ArticleH2>

      <ArticleP>
        {t(
          "Here is a walk-through of Batch Evaluate in action, demonstrating column pinning, quick trait selection, and rapid evaluation input:",
        )}
      </ArticleP>

      <ArticleVideo
        src={s3Media("evaluate-multiple-demo.mp4")}
        caption={t(
          "Walk-through of Batch Evaluate: column pinning, trait scoring, and swift data entry.",
        )}
      />

      <ArticleH2>{t("Save Everything in One Tap")}</ArticleH2>

      <ArticleP>
        {t(
          "Working under direct sunlight and dusty field conditions means teams need simple, dependable controls. Batch Evaluate eliminates the friction of saving after every single variety.",
        )}
      </ArticleP>

      <ArticleP>
        {t(
          "Evaluators can fill out entries across the entire plot and tap the Save icon once to submit all evaluations at the same time. If someone attempts to navigate away before saving, built-in safety prompts prevent accidental data loss.",
        )}
      </ArticleP>

      <ArticleH2>{t("What This Means for Seed Teams")}</ArticleH2>

      <FeatureGrid>
        <Feature title={t("Faster Field Operations")}>
          {t(
            "Eliminates repetitive screen transitions, cutting the time required to evaluate large trials.",
          )}
        </Feature>
        <Feature title={t("Flexible Evaluation Methods")}>
          {t(
            "Supports both full-variety evaluations and single-trait comparative screening down the rows.",
          )}
        </Feature>
        <Feature title={t("Mitigates Evaluation Subjectivity")}>
          {t(
            "Having key variables visible at once makes it easy to benchmark ratings against the field and maintain an objective baseline.",
          )}
        </Feature>
        <Feature title={t("Rapid Availability for Sales")}>
          {t(
            "Evaluation data reaches the office and the Variety Catalog immediately, accelerating commercial decisions.",
          )}
        </Feature>
      </FeatureGrid>

      <ArticleP>
        {t(
          "Trial software should fit the way teams actually operate in the dirt, not the other way around. By listening to feedback from field teams and delivering tools like Batch Evaluate, SeedSense continues to make trial data collection faster, simpler, and more useful for the entire organization.",
        )}
      </ArticleP>

      <ArticleCta
        text={t("Ready to accelerate your trial evaluations?")}
        buttonLabel={t("Request a Demo")}
      />
    </BlogPostLayout>
  );
}
