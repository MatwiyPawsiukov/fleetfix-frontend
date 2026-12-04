import type { Metadata } from "next";
import { CallToAction, Faq } from "@/components/home/sections";
import { pageMetadata, resolveLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  return pageMetadata(params, "faq");
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Faq locale={locale} titleAs="h1" />
      <CallToAction locale={locale} />
    </>
  );
}
