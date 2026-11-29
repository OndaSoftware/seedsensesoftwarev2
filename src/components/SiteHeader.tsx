"use client";

import Image from "next/image";
import Link from "@/i18n/link";
import LanguageSwitcher from "@/i18n/LanguageSwitcher";
import { s3Media } from "@/lib/media";
import { navLinks } from "@/lib/site";
import OpenAppButton from "@/components/OpenAppButton";
import SessionCta from "@/components/SessionCta";
import { useT } from "@/i18n/client";

export default function SiteHeader() {
  const t = useT();
  return (
    <header className="sticky top-0 z-50 flex h-19 items-center border-b border-sage/30 bg-white/90 backdrop-blur-md">
      <div className="relative flex w-full items-center justify-between px-4 sm:px-8">
        <Link href="/" aria-label={t("SeedSense home")} className="transition-opacity hover:opacity-70">
          <Image
            src={s3Media("sslogo.png")}
            alt={t("SeedSense Logo")}
            width={134}
            height={48}
            priority
            className="h-8 w-auto sm:h-12"
          />
        </Link>

        <nav
          aria-label={t("Main navigation")}
          className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
        >
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative text-sm font-medium tracking-wide text-moss transition-colors hover:text-primary"
                >
                  {t(link.label)}
                  <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-primary transition-all duration-250 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          {/*
            Below 1050px the session is irrelevant: the web app refuses to
            render at that width anyway, so every visitor gets "Open App".
            Above it, the label reflects whether they are signed in.
          */}
          <OpenAppButton className="rounded-full border-[1.5px] border-primary/30 px-3 py-2 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-primary/5 sm:px-5 sm:py-2.5 sm:text-[0.95rem] app:hidden" />
          <SessionCta className="hidden rounded-full border-[1.5px] border-primary/30 px-6 py-2.5 text-[0.95rem] font-semibold text-primary transition-all hover:border-primary hover:bg-primary/5 app:inline-block" />
          <LanguageSwitcher
            buttonClassName="flex size-9 items-center justify-center rounded-full text-moss transition-colors hover:bg-primary/5 hover:text-primary sm:size-10"
            menuClassName="overflow-hidden rounded-xl border border-sage/40 bg-white py-1 shadow-[0_12px_32px_rgba(8,15,10,0.14)]"
            itemClassName="px-4 py-2.5 text-sm text-moss transition-colors hover:bg-primary/5"
            activeItemClassName="font-semibold text-primary"
          />
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-primary-dark hover:shadow-[0_6px_20px_rgba(40,89,59,0.25)] sm:px-6 sm:py-2.5 sm:text-[0.95rem]"
          >
            {t("Request a Demo")}
          </a>
        </div>
      </div>
    </header>
  );
}
