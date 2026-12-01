'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import BugSwarm from '@/components/bugSwarm';
import { DecoderText } from '@/components/decoderText/decoderText';
import { Button } from '@/components/ui/button';
import { projects, type ProjectLocale } from '@/data/projects';
import { isPtBrPathname, withPtBrPrefix } from '@/lib/locale-paths';

const traceKeys = ['request', 'security', 'persistence', 'response'] as const;
const processKeys = ['contract', 'security', 'quality', 'delivery'] as const;

const TEXT_LINK = 'inline-flex min-h-[44px] items-center text-sm font-medium underline underline-offset-4';

export default function Home() {
  const { t, i18n } = useTranslation('home');
  const pathname = usePathname();
  const locale: ProjectLocale = i18n.resolvedLanguage === 'pt-BR' ? 'pt-BR' : 'en';
  const localizePath = (href: string) => (isPtBrPathname(pathname) ? withPtBrPrefix(href) : href);
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
  const eyebrow = t('home.eyebrow');

  return (
    <>
      {/* Home only, first so the off switch is the first keyboard stop. It must stay outside
          .portfolio-page: the zoom there would draw the bugs away from the mouse. */}
      <BugSwarm hideLabel={t('home.bugs.hide')} showLabel={t('home.bugs.show')} />

      <div className="portfolio-page">
        <section className="portfolio-panel">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* The invisible final text sets the size, also in the server HTML;
                the animation runs on top of it and can never move the page. */}
            <p className="flex min-h-[40px] items-center font-mono text-[13px] leading-5">
              <span className="sr-only">{eyebrow}</span>
              <span aria-hidden="true" className="relative block font-bold">
                <span className="invisible">{eyebrow}</span>
                {/* Never clip this: a sub-pixel difference would hide the last word. */}
                <span className="absolute inset-y-0 left-0 -right-[1ch]">
                  <DecoderText text={eyebrow} />
                </span>
              </span>
            </p>
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              {t('home.availability')}
            </p>
          </div>

          <h1 className="mt-8 max-w-[780px] text-[clamp(36px,6vw,60px)] font-semibold leading-[1.06]">
            {t('home.title')}
          </h1>
          <p className="mt-6 max-w-[640px] text-[clamp(16px,2.2vw,18px)] leading-7 text-muted-foreground">
            {t('home.description')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="px-5">
              <Link href={localizePath('/projects')}>{t('home.projects_button')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-5">
              <Link href={localizePath('/contact')}>{t('home.contact_button')}</Link>
            </Button>
            <a href="https://github.com/mateusribeirocampos" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
              {t('home.github_button')}
            </a>
          </div>

          <p className="mt-8 font-mono text-[13px] leading-6">
            <span className="text-muted-foreground">{t('home.stack_label')}: </span>
            {t('home.stack')}
          </p>

          <ol className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-4 border-t pt-2">
            {traceKeys.map((key, position) => (
              <li key={key} className="min-w-0 py-3">
                <p className="font-mono text-xs leading-4 text-muted-foreground">
                  {String(position + 1).padStart(2, '0')} / {t('home.trace.' + key)}
                </p>
                <p className="mt-1 font-mono text-[13px] font-medium leading-5 [overflow-wrap:anywhere]">
                  {t('home.trace.' + key + '_value')}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="portfolio-panel">
          <p className="portfolio-kicker">{t('home.evidence.eyebrow')}</p>
          <h2 className="portfolio-title mt-3 max-w-[640px]">{t('home.evidence.title')}</h2>

          <div className="mt-6">
            {featuredProjects.map((project, position) => (
              <article key={project.slug} className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t py-6">
                <span className="w-8 font-mono text-sm text-muted-foreground">
                  {String(position + 1).padStart(2, '0')}
                </span>
                <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-1.5">
                  <p className="portfolio-kicker">
                    {project.kind[locale]} · {project.status[locale]}
                  </p>
                  <h3 className="text-2xl font-semibold leading-8">{project.title}</h3>
                  <p className="leading-7 text-muted-foreground">{project.summary[locale]}</p>
                </div>
                <Link href={localizePath('/projects') + '#' + project.slug} className={TEXT_LINK}>
                  {t('home.evidence.project_link')}
                  <span className="sr-only">: {project.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-panel">
          <p className="portfolio-kicker">{t('home.process.eyebrow')}</p>
          <h2 className="portfolio-title mt-3">{t('home.process.title')}</h2>

          <ol className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(190px,100%),1fr))] gap-6">
            {processKeys.map((key, position) => (
              <li key={key} className="border-t-2 border-signal pt-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(position + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-semibold leading-6">{t('home.process.steps.' + key + '.title')}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {t('home.process.steps.' + key + '.description')}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="portfolio-panel">
          <p className="portfolio-kicker">{t('home.closing.eyebrow')}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-6">
            <h2 className="portfolio-title max-w-[640px] flex-[1_1_420px]">{t('home.closing.title')}</h2>
            <Button asChild size="lg" className="px-5">
              <Link href={localizePath('/contact')}>{t('home.contact_button')}</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
