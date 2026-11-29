import type { Metadata } from "next";
import type { ReactNode } from "react";

import ResourcesRoot from "@/components/resources/ResourcesRoot";
import { resourcesLayoutMetadata } from "@/views/resources/metadata";

/**
 * Second root layout, owning everything under /resources (English). The
 * Spanish/Portuguese trees live in src/app/[locale]/(resources); both render
 * the same document — see src/components/resources/ResourcesRoot.tsx for why
 * the help center is a separate document from the marketing site.
 *
 * The metadata carries NOINDEX_METADATA — layer 2 of 3 keeping the help center
 * out of search results. See src/lib/resources/no-index.ts.
 */
export const metadata: Metadata = resourcesLayoutMetadata("en");

export default function ResourcesRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <ResourcesRoot locale="en">{children}</ResourcesRoot>;
}
