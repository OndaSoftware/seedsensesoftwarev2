"use client";

import { useLocale } from "@/i18n/client";
import Link from "@/i18n/link";
import { toResourcesHref } from "@/lib/resources/href";

/** Internal links get client-side navigation (in the reader's language); external ones open safely. */
export function MdxLink({ href = "", ...props }: React.ComponentProps<"a">) {
  const locale = useLocale();
  if (href.startsWith("/")) {
    return <Link href={toResourcesHref(href, locale)} {...props} />;
  }
  if (href.startsWith("#")) {
    return <a href={href} {...props} />;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}
