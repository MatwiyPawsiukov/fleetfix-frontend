import {
  CallToAction,
  CustomerMessages,
  Explore,
  Hero,
  Problems,
  TrustStrip,
} from "@/components/home/sections";
import { resolveLocale } from "./locale";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Hero locale={locale} />
      <TrustStrip locale={locale} />
      <Problems locale={locale} />
      <Explore locale={locale} />
      <CustomerMessages locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
