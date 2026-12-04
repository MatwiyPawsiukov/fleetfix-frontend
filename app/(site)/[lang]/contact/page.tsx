import type { Metadata } from "next";
import { CallToAction, Contact } from "@/components/home/sections";
import { pageMetadata, resolveLocale } from "../locale";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  return pageMetadata(params, "contact");
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Contact locale={locale} titleAs="h1" />
      <CallToAction locale={locale} />
    </>
  );
}
