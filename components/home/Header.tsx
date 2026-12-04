"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { HomeContent } from "@/data/home";
import { localeLabels, localizePath, locales, stripLocale, type Locale } from "@/lib/i18n";
import { Icon } from "./icons";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

type HeaderTexts = { t: HomeContent["header"]; navLinks: HomeContent["navLinks"] };

type HeaderProps = HeaderTexts & {
  locale: Locale;
  /** Header texts of the other languages; used only to reserve space (see <Fit>). */
  others: HeaderTexts[];
};

/**
 * Renders `text` in a box as wide as the widest of `text` and `ghosts`. The ghosts are
 * invisible and hidden from screen readers, so menu items and buttons keep the same
 * size in every language and the header doesn't move when the language changes.
 */
function Fit({ text, ghosts }: { text: string; ghosts: string[] }) {
  return (
    <span className="inline-grid justify-items-center">
      <span className="col-start-1 row-start-1">{text}</span>
      {ghosts.map((ghost, i) => (
        <span key={i} aria-hidden="true" className="invisible col-start-1 row-start-1">
          {ghost}
        </span>
      ))}
    </span>
  );
}

function isActive(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

function LanguageSwitcher({ locale, path, label }: { locale: Locale; path: string; label: string }) {
  return (
    <nav aria-label={label} className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold dark:bg-slate-800">
      {locales.map((l) => {
        const current = l === locale;
        return (
          <Link
            key={l}
            href={localizePath(path, l)}
            hrefLang={l}
            lang={l}
            aria-current={current ? "true" : undefined}
            className={`rounded-md px-2 py-1 transition-colors ${
              current
                ? "bg-white text-ink shadow-sm dark:bg-slate-700 dark:text-white"
                : "text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {localeLabels[l]}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header({ locale, t, navLinks, others }: HeaderProps) {
  const ghostsOf = (pick: (texts: HeaderTexts) => string) => others.map(pick);
  // Path without the locale prefix ("/de/pricing" → "/pricing"). Ukrainian pages are
  // served from /uk/* through a rewrite, so the server sees "/uk/pricing" while the
  // browser shows "/pricing" — stripping the prefix keeps both renders identical.
  const path = stripLocale(usePathname());
  // The menu remembers the page it was opened on, so it closes by itself
  // as soon as the route changes (link click, back button, etc.).
  const [menuOpenedOn, setMenuOpenedOn] = useState<string | null>(null);
  const open = menuOpenedOn === path;
  const closeMenu = () => setMenuOpenedOn(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpenedOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-lg dark:border-slate-800/80 dark:bg-slate-950/85"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* On desktop a 1fr | auto | 1fr grid keeps the menu centered, so it doesn't
          move when the buttons on the right change width with the language. */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link href={localizePath("/", locale)} aria-label={t.homeAria} className="shrink-0 justify-self-start">
          <Logo />
        </Link>

        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link, i) => {
              const active = isActive(path, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={localizePath(link.href, locale)}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5 ${
                      active
                        ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                        : "text-slate-600 hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <Fit text={link.label} ghosts={ghostsOf((o) => o.navLinks[i]?.label ?? "")} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 justify-self-end whitespace-nowrap lg:flex">
          <LanguageSwitcher locale={locale} path={path} label={t.languageAria} />
          <ThemeToggle label={t.themeAria} title={t.themeTitle} />
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Fit text={t.login} ghosts={ghostsOf((o) => o.t.login)} />
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition-colors hover:bg-brand-700"
          >
            <Fit text={t.tryFree} ghosts={ghostsOf((o) => o.t.tryFree)} />
          </Link>
        </div>

        <div className="-mr-2 flex items-center gap-1 lg:hidden">
          <LanguageSwitcher locale={locale} path={path} label={t.languageAria} />
          <ThemeToggle label={t.themeAria} title={t.themeTitle} />
          <button
            type="button"
            onClick={() => setMenuOpenedOn(open ? null : path)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-5 pb-6 pt-3 sm:px-8 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <nav aria-label={t.mobileNav}>
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const active = isActive(path, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={localizePath(link.href, locale)}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-3 py-3 text-base font-medium ${
                        active
                          ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                          : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-4 grid gap-2">
            <Link
              href="/login"
              onClick={closeMenu}
              className="rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {t.login}
            </Link>
            <Link
              href="/register"
              onClick={closeMenu}
              className="rounded-lg bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              {t.tryFree}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
