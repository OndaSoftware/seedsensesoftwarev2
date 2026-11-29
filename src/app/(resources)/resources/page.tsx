import type { Metadata } from "next";

import { resourcesHomeMetadata } from "@/views/resources/metadata";
import { ResourcesHomeView } from "@/views/resources/home";

export const metadata: Metadata = resourcesHomeMetadata("en");

export default function HomePage() {
  return <ResourcesHomeView locale="en" />;
}
