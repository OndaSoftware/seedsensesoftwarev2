import type { Metadata } from "next";
import SiteRoot from "@/components/SiteRoot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteRoot locale="en">{children}</SiteRoot>;
}
