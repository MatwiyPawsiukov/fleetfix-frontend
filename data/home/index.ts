import type { Locale } from "@/lib/i18n";
import { de } from "./de";
import { uk, type HomeContent } from "./uk";

export type { HomeContent };

const content: Record<Locale, HomeContent> = { uk, de };

/** All texts of the public site in the given language. */
export function getHomeContent(locale: Locale): HomeContent {
  return content[locale];
}
