import { msg } from "@/i18n/translate";
import { s3Media } from "@/lib/media";

export type PostCategory = "business-insights" | "product-features";

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
}

export const categoryLabels: Record<PostCategory, string> = {
  "business-insights": msg("Business Insights"),
  "product-features": msg("Product Features"),
};

/** Ordered newest-first, mirroring the original all-blogs.html grid. */
export const posts: PostMeta[] = [
  {
    slug: "evaluate-multiple",
    title:
      msg("Batch Evaluate: Faster Field Evaluations, Built Around How Ground Teams Work"),
    excerpt:
      msg("Long trials should not mean slow evaluations. Inspired by direct feedback from the Seedway team, Batch Evaluate introduces a table-based evaluation interface that gives field teams the autonomy to score trials row by row or pin traits to complete evaluations significantly faster."),
    category: "product-features",
    readTime: msg("4 min read"),
    date: msg("October 2026"),
    image: s3Media("evaluate-multiple-field.png"),
    imageAlt: msg("Commercial onion trial plots in the field"),
  },
  {
    slug: "meet-the-variety-catalog",
    title:
      msg("Meet the Variety Catalog: Find Your Next Winning Variety in Your Trial Data"),
    excerpt:
      msg("The new Variety Catalog turns your trial data into a decision tool. Find your next product, compare trialed varieties side by side, and give your sales team proof."),
    category: "business-insights",
    readTime: msg("5 min read"),
    date: msg("August 2026"),
    image: s3Media("seed-trial-meeting-room.jpg"),
    imageAlt:
      msg("Seed company team reviewing variety trial results in a meeting room"),
  },
  {
    slug: "field-trial-to-sales-pitch",
    title:
      msg("From Field Trial to Sales Pitch: How to Turn Performance Data into Deals"),
    excerpt:
      msg("Your best salespeople aren't closing deals with brochures — they're closing them with proof. Here's how to turn your trial data into your strongest sales tool."),
    category: "business-insights",
    readTime: msg("5 min read"),
    date: msg("April 2026"),
    image: s3Media("girl-farmer-tablet-field.jpg"),
    imageAlt: msg("Agronomist reviewing seed trial data on a tablet in the field"),
  },
  {
    slug: "dealer-supplier-communication-b2",
    title:
      msg("Bridging the Communication Gap Between Seed Suppliers & Distributors"),
    excerpt:
      msg("Discover how SeedSense facilitates real-time data sharing between distributors and breeding companies to improve variety selection decisions."),
    category: "business-insights",
    readTime: msg("4 min read"),
    date: msg("April 2025"),
    image: s3Media("smallplots3.jpg"),
    imageAlt: msg("Seed trial plots in the field"),
  },
  {
    slug: "software-value-b1",
    title: msg("How SeedSense Helps Seed Companies Boost Their Bottom Line"),
    excerpt:
      msg("By improving data collection, streamlining collaboration, and delivering real-time insights, SeedSense enables seed companies to move faster and make smarter decisions."),
    category: "business-insights",
    readTime: msg("5 min read"),
    date: msg("March 2025"),
    image: s3Media("mixedlettuce.jpg"),
    imageAlt: msg("Mixed lettuce varieties in trial"),
  },
  {
    slug: "automated-reports",
    title: msg("Automated Reports: Simplify Your Seed Trials with SeedSense"),
    excerpt:
      msg("Generate trial maps and evaluation reports instantly. Share tailored PDFs with suppliers, farmers, and teams via email links — no spreadsheets, no hassle."),
    category: "product-features",
    readTime: msg("4 min read"),
    date: msg("2025"),
    image: s3Media("pic01new.jpg"),
    imageAlt: msg("Seed trial automated reporting"),
  },
  {
    slug: "wheres-your-trial-data",
    title: msg("Where's Your Trial Data? How to Keep It All in One Place"),
    excerpt:
      msg("Discover how centralizing your trial data prevents lost insights and drives smarter decisions for your seed company."),
    category: "product-features",
    readTime: msg("5 min read"),
    date: msg("2025"),
    image: s3Media("pic02new.jpg"),
    imageAlt: msg("Centralized seed trial data"),
  },
  {
    slug: "seedsense-spanish-port",
    title: msg("SeedSense in English, Spanish, and Portuguese: Trial Anywhere"),
    excerpt:
      msg("Learn how SeedSense's multilingual support empowers product development teams to manage trials seamlessly in their native language."),
    category: "product-features",
    readTime: msg("3 min read"),
    date: msg("2025"),
    image: s3Media("pic03new.jpg"),
    imageAlt: msg("Global seed trial teams"),
  },
];

export const featuredPost = posts[0];

export function getPost(slug: string): PostMeta {
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    throw new Error(`Unknown blog post slug: ${slug}`);
  }
  return post;
}
