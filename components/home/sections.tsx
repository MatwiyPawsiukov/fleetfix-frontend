import Link from "next/link";
import { getHomeContent } from "@/data/home";
import { localizePath, sitePaths, type Locale } from "@/lib/i18n";
import { DashboardPreview } from "./DashboardPreview";
import { Icon } from "./icons";
import { Logo } from "./Logo";

type LocaleProps = { locale: Locale };
// On a sub-page the first section's title is rendered as the page's <h1>.
type TitleProps = LocaleProps & { titleAs?: "h1" | "h2" };

// Footer links mix site pages (localized) and app pages like /portal (Ukrainian only).
function localizeSitePath(href: string, locale: Locale) {
  const path = href.split("#")[0];
  return (sitePaths as readonly string[]).includes(path) ? localizePath(href, locale) : href;
}

function SectionHeading({
  eyebrow,
  title,
  text,
  inverted = false,
  as: Title = "h2",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  inverted?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p
        className={`text-sm font-semibold uppercase tracking-wider ${
          inverted ? "text-brand-300" : "text-brand-600 dark:text-brand-400"
        }`}
      >
        {eyebrow}
      </p>
      <Title
        className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${
          inverted ? "text-white" : "text-ink dark:text-white"
        }`}
      >
        {title}
      </Title>
      {text && (
        <p className={`mt-4 text-lg text-pretty ${inverted ? "text-slate-300" : "text-slate-600 dark:text-slate-400"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export function Hero({ locale }: LocaleProps) {
  const t = getHomeContent(locale).hero;
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:gap-16 sm:px-8 sm:pb-24 sm:pt-14 lg:grid-cols-[1fr_1.15fr] lg:pb-32 lg:pt-20">
        <div>
          <Link
            href={localizePath("/features", locale)}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 py-1 pl-1 pr-3 text-xs font-medium text-brand-800 transition-colors hover:bg-brand-100 dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-brand-200 dark:hover:bg-brand-500/20"
          >
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              {t.badgeNew}
            </span>
            {t.badge}
            <Icon name="arrow-right" className="size-3.5" />
          </Link>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl dark:text-white">
            {t.titleStart}{" "}
            <span className="bg-linear-to-r from-brand-600 to-violet-600 bg-clip-text dark:from-brand-400 dark:to-violet-400 text-transparent">
              {t.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-slate-600 dark:text-slate-400">
            {t.text}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:-translate-y-0.5 hover:bg-brand-700"
            >
              {t.ctaPrimary}
              <Icon name="arrow-right" className="size-4" />
            </Link>
            <Link
              href={localizePath("/how-it-works", locale)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              {t.ctaSecondary}
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {t.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Icon name="check" className="size-4 text-emerald-600 dark:text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <DashboardPreview locale={locale} />
      </div>
    </section>
  );
}

/* ───────────────────────── Trust strip ───────────────────────── */

export function TrustStrip({ locale }: LocaleProps) {
  const t = getHomeContent(locale).trust;
  return (
    <section aria-label={t.aria} className="border-y border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/40">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:px-8 md:grid-cols-4">
        {t.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3 text-sm font-medium text-slate-600 md:justify-center dark:text-slate-400">
            <Icon name={item.icon} className="size-5 shrink-0 text-slate-400 dark:text-slate-500" />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── Problems → Solutions ───────────────────────── */

export function Problems({ locale }: LocaleProps) {
  const t = getHomeContent(locale).problems;
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <div className="mt-10 grid sm:mt-14 gap-4 md:grid-cols-2">
          {t.items.map((p) => (
            <div
              key={p.before}
              className="group flex flex-col gap-3 rounded-2xl sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:shadow-black/30"
            >
              <p className="text-sm text-slate-400 line-through decoration-slate-300 dark:text-slate-500 dark:decoration-slate-600">{p.before}</p>
              <span className="grid size-8 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform dark:bg-brand-500/15 dark:text-brand-300 sm:group-hover:translate-x-0.5">
                <Icon name="arrow-right" className="size-4 rotate-90 sm:rotate-0" />
              </span>
              <p className="text-sm font-medium text-ink dark:text-slate-100">{p.after}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Workflow ───────────────────────── */

export function Workflow({ locale, titleAs }: TitleProps) {
  const t = getHomeContent(locale).workflow;
  return (
    <section id="workflow" className="relative isolate overflow-hidden bg-ink py-16 sm:py-24 lg:py-28 dark:border-y dark:border-slate-800 dark:bg-slate-900/60">
      <div
        aria-hidden="true"
        className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading inverted as={titleAs} eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <ol className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => {
            const accent = step.accent;
            return (
              <li
                key={step.label}
                className={`relative rounded-2xl border p-5 ${
                  accent
                    ? "border-brand-400/60 bg-brand-600/20 ring-1 ring-brand-400/30"
                    : "border-white/10 bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-8 place-items-center rounded-full font-mono text-xs font-semibold ${
                      accent ? "bg-brand-500 text-white" : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold text-white">{step.label}</h3>
                </div>
                <p className="mt-3 text-sm text-slate-400">{step.hint}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.rules.map((card) => (
            <div key={card.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Features ───────────────────────── */

export function Features({ locale, titleAs }: TitleProps) {
  const t = getHomeContent(locale).features;
  return (
    <section id="features" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as={titleAs} eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <div className="mt-10 grid sm:mt-14 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((f) => (
            <article
              key={f.title}
              className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500/40 dark:hover:shadow-black/30"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-400/20">
                  <Icon name={f.icon} className="size-5" />
                </span>
                {f.plan && (
                  <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-violet-700 ring-1 ring-violet-100 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/20">
                    {f.plan}
                  </span>
                )}
              </div>
              <h3 className="mt-5 font-semibold text-ink dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Roles ───────────────────────── */

export function Roles({ locale }: LocaleProps) {
  const t = getHomeContent(locale).roles;
  return (
    <section id="roles" className="bg-slate-50 py-16 sm:py-24 lg:py-28 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <div className="mt-10 grid sm:mt-14 gap-6 lg:grid-cols-3">
          {t.items.map((role) => (
            <article
              key={role.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-600/25">
                  <Icon name={role.icon} className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink dark:text-white">{role.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{role.subtitle}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-6 dark:border-slate-800">
                {role.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Customer messages ───────────────────────── */

export function CustomerMessages({ locale }: LocaleProps) {
  const t = getHomeContent(locale).messages;
  return (
    <section className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:gap-16 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl dark:text-white">
            {t.title}
          </h2>
          <p className="mt-4 text-lg text-pretty text-slate-600 dark:text-slate-400">{t.text}</p>
          <ul className="mt-8 space-y-4">
            {t.points.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
                  <Icon name={item.icon} className="size-4" />
                </span>
                <span className="pt-1 text-slate-700 dark:text-slate-300">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Phone mock */}
        <div className="relative mx-auto w-full max-w-xs">
          <div
            aria-hidden="true"
            className="absolute -inset-10 -z-10 rounded-full bg-linear-to-tr from-brand-300/30 to-violet-300/30 blur-3xl dark:from-brand-500/20 dark:to-violet-500/20"
          />
          <div
            role="img"
            aria-label={t.phoneAria}
            className="rounded-[2.5rem] border-8 border-ink bg-ink shadow-2xl shadow-slate-900/20 dark:border-slate-800 dark:bg-slate-800 dark:shadow-black/50"
          >
            <div className="overflow-hidden rounded-[2rem] bg-slate-50 dark:bg-slate-950">
              <div className="flex items-center justify-center pb-3 pt-4">
                <span className="h-5 w-20 rounded-full bg-ink dark:bg-slate-800" />
              </div>
              <div className="border-b border-slate-200 px-5 pb-3 text-center dark:border-slate-800">
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-brand-200">
                  AW
                </span>
                <p className="mt-1 text-xs font-semibold text-ink dark:text-white">Autohaus Weber</p>
              </div>
              <div className="space-y-4 px-4 py-5">
                {t.sms.map((m) => (
                  <div key={m.time + m.text}>
                    <p className="mb-1 text-center text-[10px] text-slate-400 dark:text-slate-500">{m.time}</p>
                    <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[13px] leading-snug text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700">
                      {m.text}
                    </p>
                  </div>
                ))}
                <p className="ml-auto max-w-[40%] rounded-2xl rounded-br-md bg-brand-600 px-3.5 py-2.5 text-[13px] text-white">
                  {t.reply}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Explore (home teasers) ───────────────────────── */

export function Explore({ locale }: LocaleProps) {
  const t = getHomeContent(locale).explore;
  return (
    <section className="bg-slate-50 py-16 sm:py-24 lg:py-28 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-10 grid sm:mt-14 gap-5 md:grid-cols-3">
          {t.cards.map((card) => (
            <Link
              key={card.href}
              href={localizePath(card.href, locale)}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500/40 dark:hover:shadow-black/30"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                <Icon name={card.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-semibold text-ink dark:text-white">{card.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{card.text}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
                {t.more}
                <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Pricing ───────────────────────── */

export function Pricing({ locale, titleAs }: TitleProps) {
  const t = getHomeContent(locale).pricing;
  return (
    <section id="pricing" className="bg-slate-50 py-16 sm:py-24 lg:py-28 dark:bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading as={titleAs} eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <div className="mx-auto mt-10 grid sm:mt-14 max-w-6xl gap-6 md:grid-cols-3 lg:grid-cols-3">
          {t.plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-8 ${
                plan.featured
                  ? "bg-ink text-white shadow-2xl shadow-brand-900/20 ring-1 ring-ink dark:bg-slate-900 dark:ring-brand-500/50"
                  : "border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-linear-to-r from-brand-500 to-violet-500 px-3 py-1 text-xs font-semibold text-white">
                  {t.popular}
                </span>
              )}
              <h3 className={`text-lg font-semibold ${plan.featured ? "text-white" : "text-ink dark:text-white"}`}>
                {plan.name}
              </h3>
              <p className={`mt-1 text-sm ${plan.featured ? "text-slate-400" : "text-slate-500 dark:text-slate-400"}`}>
                {plan.description}
              </p>
              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">{plan.price} €</span>
                <span className={plan.featured ? "text-slate-400" : "text-slate-500 dark:text-slate-400"}>{t.perMonth}</span>
              </p>
              <p
                className={`mt-2 inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                  plan.featured ? "bg-white/10 text-slate-200" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Icon name="users" className="size-3.5" />
                {plan.staff}
              </p>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Icon
                      name="check"
                      className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-brand-300" : "text-brand-600 dark:text-brand-400"}`}
                    />
                    <span className={plan.featured ? "text-slate-200" : "text-slate-700 dark:text-slate-300"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={`mt-8 rounded-xl px-5 py-3 text-center text-sm font-semibold transition-colors ${
                  plan.featured
                    ? "bg-brand-500 text-white hover:bg-brand-400"
                    : "bg-slate-900 text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                }`}
              >
                {t.tryPlan.replace("{plan}", plan.name)}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">{t.note}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

export function Faq({ locale, titleAs }: TitleProps) {
  const t = getHomeContent(locale).faq;
  return (
    <section id="faq" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading as={titleAs} eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {t.items.map((item) => (
            <details key={item.q} className="group px-5 sm:px-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium text-ink dark:text-white">
                {item.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition-transform group-open:rotate-45 dark:bg-slate-800 dark:text-slate-400">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

export function Contact({ locale, titleAs }: TitleProps) {
  const t = getHomeContent(locale).contact;
  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading as={titleAs} eyebrow={t.eyebrow} title={t.title} text={t.text} />

        <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
          {t.items.map((item) => {
            const value = (
              <span className="mt-1 block break-words font-medium text-ink dark:text-white">{item.value}</span>
            );
            return (
              <li
                key={item.label}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-400/20">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="transition-colors hover:text-brand-600 dark:hover:text-brand-400">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA ───────────────────────── */

export function CallToAction({ locale }: LocaleProps) {
  const t = getHomeContent(locale).cta;
  return (
    <section id="start" className="px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-br from-brand-600 via-brand-700 to-violet-700 px-6 py-16 text-center shadow-2xl shadow-brand-900/20 sm:px-16 sm:py-20">
        <div
          aria-hidden="true"
          className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
        />
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
          {t.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-brand-100">{t.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-700 shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {t.register}
            <Icon name="arrow-right" className="size-4" />
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {t.demo}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */

export function Footer({ locale }: LocaleProps) {
  const content = getHomeContent(locale);
  const t = content.footer;
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:grid-cols-3 sm:px-8 sm:py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="col-span-2 sm:col-span-3 md:col-span-1">
          <Link href={localizePath("/", locale)} aria-label={content.header.homeAria} className="inline-block">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-slate-500 dark:text-slate-400">{t.tagline}</p>
        </div>
        {t.columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-ink dark:text-white">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <Link
                      href={localizeSitePath(link.href, locale)}
                      className="text-sm text-slate-500 transition-colors hover:text-ink dark:text-slate-400 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <span className="text-sm text-slate-400 dark:text-slate-500">{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:px-8 dark:text-slate-500">
          <p>{t.rights}</p>
          <p className="flex items-center gap-1.5">
            <Icon name="globe" className="size-3.5" />
            Hosted in Germany 🇩🇪
          </p>
        </div>
      </div>
    </footer>
  );
}
