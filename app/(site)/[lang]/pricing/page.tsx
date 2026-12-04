import type { Metadata } from "next";
import { CallToAction, Faq, Pricing } from "@/components/home/sections";
import { pageMetadata, resolveLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  return pageMetadata(params, "pricing");
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Pricing locale={locale} titleAs="h1" />
      <Faq locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
