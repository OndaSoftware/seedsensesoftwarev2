"use client";

import { Check, Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLocale, useT } from "./client";
import { LOCALE_STORAGE_KEY, localeNames, locales, switchLocalePath, type Locale } from "./config";

/**
 * Globe-icon language menu. Persists the choice (so the English auto-detect
 * script does not bounce the visitor back) and navigates to the same page in
 * the chosen language. Styling hooks are passed in so the marketing site and
 * the help center can each use their own design tokens.
 */
export default function LanguageSwitcher({
  buttonClassName = "",
  menuClassName = "",
  itemClassName = "",
  activeItemClassName = "",
}: {
  buttonClassName?: string;
  menuClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
}) {
  const t = useT();
  const current = useLocale();
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(locale: Locale) {
    setOpen(false);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {}
    if (locale === current) return;
    router.push(switchLocalePath(pathname, locale) + window.location.search + window.location.hash);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t("Change language")}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={buttonClassName}
      >
        <Globe aria-hidden className="size-[1.15rem]" />
        <span className="sr-only">{localeNames[current]}</span>
      </button>
      {open && (
        <ul role="menu" className={`absolute right-0 top-full z-50 mt-2 min-w-40 ${menuClassName}`}>
          {locales.map((locale) => (
            <li key={locale} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={locale === current}
                lang={locale}
                onClick={() => choose(locale)}
                className={`flex w-full items-center justify-between gap-3 text-left ${itemClassName} ${
                  locale === current ? activeItemClassName : ""
                }`}
              >
                {localeNames[locale]}
                {locale === current && <Check aria-hidden className="size-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
