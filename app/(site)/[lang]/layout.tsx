import type { Metadata } from "next";
import { Header } from "@/components/home/Header";
import { HtmlLang } from "@/components/home/HtmlLang";
import { Footer } from "@/components/home/sections";
import { getHomeContent } from "@/data/home";
import { locales } from "@/lib/i18n";
import { resolveLocale } from "./locale";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { meta } = getHomeContent(await resolveLocale(params));
  return {
    title: { default: meta.title, template: "%s — FleetFix" },
    description: meta.description,
  };
}

// Public site: every page shares this header and footer.
// The layout stays mounted while navigating, so only <main> changes.
export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  const t = getHomeContent(locale);
  return (
    <>
      <HtmlLang lang={locale} />
      <Header
        locale={locale}
        t={t.header}
        navLinks={t.navLinks}
        others={locales
          .filter((l) => l !== locale)
          .map((l) => ({ t: getHomeContent(l).header, navLinks: getHomeContent(l).navLinks }))}
      />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </>
  );
}
