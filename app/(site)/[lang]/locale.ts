import { notFound } from "next/navigation";
import { getHomeContent } from "@/data/home";
import { hasLocale, type Locale } from "@/lib/i18n";

/** Reads the [lang] segment; unknown values (e.g. /foo) render the 404 page. */
export async function resolveLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return lang;
}

type PageKey = keyof ReturnType<typeof getHomeContent>["meta"]["pages"];

/** Title and description of a site page in the requested language. */
export async function pageMetadata(params: Promise<{ lang: string }>, page: PageKey) {
  const { title, description } = getHomeContent(await resolveLocale(params)).meta.pages[page];
  return { title, description };
}
