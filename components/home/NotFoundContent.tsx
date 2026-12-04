"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizePath, type Locale } from "@/lib/i18n";
import { Icon, type IconName } from "./icons";
import { Logo } from "./Logo";

// The 404 page sits outside the [lang] segment, so the language is taken from the URL:
// /de/... → German, everything else → Ukrainian. Texts are kept here (not in data/home)
// so this client component doesn't pull the whole site dictionary into the bundle.
const texts: Record<
  Locale,
  {
    title: string;
    text: string;
    home: string;
    contact: string;
    homeAria: string;
    suggestions: string;
    links: { href: string; label: string; icon: IconName }[];
  }
> = {
  uk: {
    title: "Ця сторінка поїхала на ремонт",
    text: "Можливо, адресу введено з помилкою або сторінку перенесли. Спробуйте почати з головної.",
    home: "На головну",
    contact: "Написати нам",
    homeAria: "FleetFix — на головну",
    suggestions: "Можливо, ви шукали",
    links: [
      { href: "/features", label: "Можливості", icon: "clipboard" },
      { href: "/pricing", label: "Тарифи", icon: "receipt" },
      { href: "/faq", label: "Питання", icon: "message" },
    ],
  },
  de: {
    title: "Diese Seite ist gerade in der Werkstatt",
    text: "Vielleicht hat sich ein Tippfehler eingeschlichen oder die Seite ist umgezogen. Starten Sie am besten auf der Startseite.",
    home: "Zur Startseite",
    contact: "Kontakt aufnehmen",
    homeAria: "FleetFix — zur Startseite",
    suggestions: "Vielleicht suchen Sie",
    links: [
      { href: "/features", label: "Funktionen", icon: "clipboard" },
      { href: "/pricing", label: "Preise", icon: "receipt" },
      { href: "/faq", label: "FAQ", icon: "message" },
    ],
  },
};

export function NotFoundContent() {
  const pathname = usePathname() ?? "/";
  const locale: Locale = pathname === "/de" || pathname.startsWith("/de/") ? "de" : "uk";
  const t = texts[locale];
  const href = (path: string) => localizePath(path, locale);

  return (
    <main lang={locale} className="relative isolate flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-16 text-center sm:py-24">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      <Link href={href("/")} aria-label={t.homeAria}>
        <Logo />
      </Link>

      <div className="relative mt-12">
        <p
          aria-hidden="true"
          className="bg-linear-to-br from-brand-600 to-violet-600 bg-clip-text text-8xl font-semibold tracking-tighter text-transparent sm:text-9xl dark:from-brand-400 dark:to-violet-400"
        >
          404
        </p>
        <span className="absolute -right-5 -top-3 grid size-12 rotate-12 place-items-center rounded-2xl bg-white text-amber-600 shadow-lg shadow-slate-900/10 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-amber-400 dark:ring-slate-700">
          <Icon name="wrench" className="size-6" />
        </span>
      </div>

      <h1 className="mt-6 max-w-xl text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl dark:text-white">
        {t.title}
      </h1>
      <p className="mt-4 max-w-md text-pretty text-slate-600 dark:text-slate-400">{t.text}</p>

      <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
        <Link
          href={href("/")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700"
        >
          <Icon name="home" className="size-4" />
          {t.home}
        </Link>
        <Link
          href={href("/contact")}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {t.contact}
        </Link>
      </div>

      <div className="mt-12 w-full max-w-md">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{t.suggestions}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {t.links.map((link) => (
            <li key={link.href}>
              <Link
                href={href(link.href)}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-brand-200 hover:text-brand-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-500/40 dark:hover:text-brand-300"
              >
                <Icon name={link.icon} className="size-4" />
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
