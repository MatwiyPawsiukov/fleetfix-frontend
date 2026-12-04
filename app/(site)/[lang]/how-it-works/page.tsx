import type { Metadata } from "next";
import { CallToAction, CustomerMessages, Workflow } from "@/components/home/sections";
import { pageMetadata, resolveLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/how-it-works">): Promise<Metadata> {
  return pageMetadata(params, "howItWorks");
}

export default async function HowItWorksPage({ params }: PageProps<"/[lang]/how-it-works">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Workflow locale={locale} titleAs="h1" />
      <CustomerMessages locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
