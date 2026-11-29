"use client";

import Link from "@/i18n/link";
import { useT } from "@/i18n/client";
import { FaArrowRight } from "react-icons/fa";

export default function HomeAnnouncementBanner() {
  const t = useT();
  return (
    <aside
      aria-label={t("New blog post announcement")}
      className="relative z-30 border-b border-primary/20 bg-primary px-4 py-2 text-white shadow-xs"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center">
        <Link
          href="/evaluate-multiple"
          className="group inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs sm:text-sm font-medium transition-colors hover:text-white"
        >
          <span className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-0.5 text-[0.68rem] font-bold tracking-wider text-white uppercase">
            {t("New Blog")}
          </span>
          <span className="text-white/95">
            {t("Batch Evaluate: Faster field evaluations for product developers")}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-accent transition-all group-hover:gap-1.5 group-hover:text-white">
            {t("Read article")}
            <FaArrowRight
              aria-hidden
              className="text-[0.68rem] transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </div>
    </aside>
  );
}
