import type { Metadata } from "next";
import { CallToAction, Features, Roles } from "@/components/home/sections";
import { pageMetadata, resolveLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/features">): Promise<Metadata> {
  return pageMetadata(params, "features");
}

export default async function FeaturesPage({ params }: PageProps<"/[lang]/features">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Features locale={locale} titleAs="h1" />
      <Roles locale={locale} />
      <div className="pt-24 sm:pt-28">
        <CallToAction locale={locale} />
      </div>
    </>
  );
}
