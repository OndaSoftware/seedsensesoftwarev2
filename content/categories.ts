/**
 * The help center's top-level topics, in the order they appear in the sidebar
 * and in the "Browse by topic" grid on the homepage.
 *
 * A folder under `content/articles/` MUST match one of these slugs. An article
 * in an unregistered folder fails the build rather than disappearing silently
 * from navigation — see `src/lib/resources/content.ts`.
 *
 * Titles and descriptions are English msgids (wrapped in `msg()` for
 * extraction). The loader translates them per locale — use
 * `getLocalizedCategories(locale)` / `getCategory(slug, locale)` from
 * `@/lib/resources/content` rather than reading these literals directly.
 */

import { msg } from "@/i18n/translate";

export type CategoryIcon =
  | "rocket"
  | "flask"
  | "sprout"
  | "tasks"
  | "clipboard"
  | "sync"
  | "settings"
  | "lifebuoy";

export type Category = {
  slug: string;
  /** English msgid; translated by the content loader. */
  title: string;
  /** Shown on category cards and at the top of the category page. */
  description: string;
  icon: CategoryIcon;
};

export const categories: Category[] = [
  {
    slug: "getting-started",
    title: msg("Getting started"),
    description: msg(
      "Sign in, find your way around, and get SeedSense running on the device you take into the field.",
    ),
    icon: "rocket",
  },
  {
    slug: "trials",
    title: msg("Trials"),
    description: msg(
      "Create trials, work the trial catalog, lay out plots, and record what you see in the field.",
    ),
    icon: "flask",
  },
  {
    slug: "varieties",
    title: msg("Varieties"),
    description: msg(
      "Add varieties one at a time or in bulk, and keep the variety catalog accurate.",
    ),
    icon: "sprout",
  },
  {
    slug: "tasks",
    title: msg("Tasks & field work"),
    description: msg(
      "Schedule field work, assign it to evaluators, and keep track of what is due today.",
    ),
    icon: "tasks",
  },
  {
    slug: "evaluations",
    title: msg("Evaluations & grading"),
    description: msg(
      "Score varieties against traits, manage the evaluation catalog, and read the grades.",
    ),
    icon: "clipboard",
  },
  {
    slug: "data-and-sync",
    title: msg("Data, sync & offline"),
    description: msg(
      "How offline work reaches the server, and how to manage crops, regions, farmers, and suppliers.",
    ),
    icon: "sync",
  },
  {
    slug: "account-and-settings",
    title: msg("Account & settings"),
    description: msg(
      "Your profile, your team, your organization, and where notifications are sent.",
    ),
    icon: "settings",
  },
  {
    slug: "troubleshooting",
    title: msg("Troubleshooting"),
    description: msg(
      "Fixes for sign-in trouble, sync that will not finish, and data that looks wrong.",
    ),
    icon: "lifebuoy",
  },
];

export const categorySlugs = categories.map((category) => category.slug);

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
