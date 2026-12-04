"use client";

import { useEffect } from "react";

// The root layout (app/layout.tsx) sits above the [lang] segment and always
// renders <html lang="uk">. This corrects the attribute on German pages.
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [lang]);
  return null;
}
