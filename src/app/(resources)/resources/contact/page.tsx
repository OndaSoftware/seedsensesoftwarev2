import type { Metadata } from "next";

import { ContactView } from "@/views/resources/contact";
import { contactMetadata } from "@/views/resources/metadata";

export const metadata: Metadata = contactMetadata("en");

export default function ContactPage() {
  return <ContactView locale="en" />;
}
