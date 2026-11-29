"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { defaultLocale, localizeHref, type Locale } from "./config";
import { createT, type Messages, type TFunction } from "./translate";

type Ctx = { locale: Locale; t: TFunction };

// Without a provider (unit tests, isolated rendering) behave as English.
const I18nContext = createContext<Ctx>({
  locale: defaultLocale,
  t: createT(defaultLocale),
});

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ locale, t: createT(locale, messages) }), [locale, messages]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** gettext-style translator: `const t = useT(); t("Request a Demo")`. */
export function useT(): TFunction {
  return useContext(I18nContext).t;
}

export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}

/** Prefix an internal href with the current locale: `const lh = useLocalizedHref(); lh("/about")`. */
export function useLocalizedHref(): (href: string) => string {
  const locale = useLocale();
  return (href) => localizeHref(locale, href);
}
