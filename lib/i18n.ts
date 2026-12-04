// Locales of the public site. Ukrainian is the default and lives at the
// unprefixed URLs (/pricing); German lives under /de (/de/pricing).
// proxy.ts rewrites unprefixed site URLs to /uk internally.

export const locales = ["uk", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uk";

export const localeLabels: Record<Locale, string> = { uk: "UA", de: "DE" };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Site paths that exist in every locale (keep in sync with proxy.ts). */
export const sitePaths = ["/", "/features", "/how-it-works", "/pricing", "/faq", "/contact"] as const;

/** "/pricing#faq" + "de" → "/de/pricing#faq"; the default locale stays unprefixed. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** "/de/pricing" or "/uk/pricing" (internal rewrite) → "/pricing". */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}
