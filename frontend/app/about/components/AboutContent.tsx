'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';

import { DecoderLetter } from '@/components/decoderLetter/decoderLetter';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { isPtBrPathname, withPtBrPrefix } from '@/lib/locale-paths';
import { cn } from '@/lib/utils';

interface CertificationItem {
  name: string;
  institution: string;
  hours?: string;
  year: string;
}

interface TitledText {
  title: string;
  description: string;
}

interface AboutCopy {
  title: string;
  hero: { eyebrow: string; headline: string; description: string };
  profileSignals: { label: string; value: string }[];
  focus: { title: string; items: TitledText[] };
  journey: { description: string[] };
  experience: {
    title: string;
    items: { role: string; organization: string; period: string; summary: string; bullets: string[] }[];
  };
  whatSetsMeApart: TitledText;
  education: {
    title: string;
    computerScience: TitledText;
    doctorate: TitledText;
    masters: TitledText;
    agronomy: TitledText;
  };
  skills: {
    title: string;
    backend: TitledText;
    testing: TitledText;
    frontend: TitledText;
    databases: TitledText;
    devops: TitledText;
    tools: TitledText;
  };
  certifications: { title: string; items: CertificationItem[] };
  downloadResume: string;
  viewProjects: string;
  moreAbout: string;
  viewActivities: string;
  viewAllCertifications: string;
}

const VISIBLE_CERTIFICATIONS = 2;

/** Native disclosure, closed by default. `context` names it for screen readers. */
function Disclosure({
  label,
  context,
  className,
  children,
}: {
  label: string;
  context?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <details className={cn('group', className)}>
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
        {label}
        {context ? <span className="sr-only">: {context}</span> : null}
        <span aria-hidden="true" className="transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      {children}
    </details>
  );
}

function CertificationList({ items }: { items: CertificationItem[] }) {
  return (
    <ul>
      {items.map((cert) => (
        <li key={cert.name + cert.year} className="border-t py-3">
          <h3 className="font-semibold leading-6">{cert.name}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            {[cert.institution, cert.hours, cert.year].filter(Boolean).join(' · ')}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function AboutContent({
  copy,
  lang,
}: {
  copy: AboutCopy;
  lang: 'en' | 'pt-BR';
}) {
  const [downloading, setDownloading] = useState(false);
  const pathname = usePathname();
  const projectsHref = isPtBrPathname(pathname) ? withPtBrPrefix('/projects') : '/projects';

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);

    const staticFile = lang === 'pt-BR'
      ? '/resume-pt-br-port.pdf'
      : '/resume-en-port.pdf';

    const triggerDownload = (href: string, filename: string) => {
      const a = document.createElement('a');
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error('No API URL configured');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const url = `${apiUrl}/api/resume/download/${lang}`;
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      triggerDownload(objectUrl, `resume-${lang}.pdf`);
      URL.revokeObjectURL(objectUrl);
    } catch {
      // Fallback: serve static PDF directly from /public
      triggerDownload(staticFile, `resume-${lang}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  // The first journey paragraph is the summary; the second tells the research background.
  const [journeySummary, researchBackground] = copy.journey.description;
  const skillGroups = [
    copy.skills.backend,
    copy.skills.testing,
    copy.skills.frontend,
    copy.skills.databases,
    copy.skills.devops,
    copy.skills.tools,
  ];
  const education = [
    copy.education.computerScience,
    copy.education.doctorate,
    copy.education.masters,
    copy.education.agronomy,
  ];
  const certifications = copy.certifications.items;

  return (
    <div className="portfolio-page">
      <section className="portfolio-panel">
        <div className="flex flex-wrap items-start gap-8">
          <Image
            src="/images/home/profilelinkedin.jpeg"
            alt="Mateus Ribeiro de Campos"
            width={160}
            height={160}
            className="h-40 w-40 rounded-full border-2 object-cover"
            priority
          />
          <div className="flex min-w-0 flex-[1_1_min(100%,520px)] flex-col gap-3">
            <p className="portfolio-kicker">{copy.title}</p>
            {/* The invisible final text sets the size; the animation runs on top of it,
                so its random glyph widths can never move the page. */}
            <p className="font-mono text-xs leading-5 text-muted-foreground">
              <span className="sr-only">{copy.hero.eyebrow}</span>
              <span aria-hidden="true" className="relative block min-h-[40px]">
                <span className="invisible">{copy.hero.eyebrow}</span>
                {/* Never clip this: a sub-pixel difference would hide the last word. */}
                <span className="absolute inset-y-0 left-0 -right-[1ch]">
                  <DecoderLetter text={copy.hero.eyebrow} />
                </span>
              </span>
            </p>
            <h1 className="text-[clamp(24px,3.6vw,34px)] font-semibold leading-tight">{copy.hero.headline}</h1>
            <p className="leading-7 text-muted-foreground">{researchBackground}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Button size="lg" className="px-5" onClick={handleDownload} disabled={downloading}>
                {downloading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                {copy.downloadResume}
              </Button>
              <Button asChild size="lg" variant="outline" className="px-5">
                <Link href={projectsHref}>{copy.viewProjects}</Link>
              </Button>
            </div>
          </div>
        </div>

        <Disclosure label={copy.moreAbout} className="mt-4 border-t pt-1">
          <div className="flex flex-col gap-3 pt-2 leading-7 text-muted-foreground">
            <p>{copy.hero.description}</p>
            <p>{journeySummary}</p>
            <h2 className="mt-2 font-semibold text-foreground">{copy.whatSetsMeApart.title}</h2>
            <p>{copy.whatSetsMeApart.description}</p>
          </div>
        </Disclosure>

        <dl className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] gap-5 border-t pt-5">
          {copy.profileSignals.map((signal) => (
            <div key={signal.label}>
              <dt className="portfolio-kicker">{signal.label}</dt>
              <dd className="mt-1.5 text-[15px] font-semibold leading-6">{signal.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="portfolio-panel">
        <h2 className="portfolio-title">{copy.focus.title}</h2>
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-6">
          {copy.focus.items.map((item) => (
            <div key={item.title} className="border-t pt-4">
              <h3 className="font-semibold leading-6">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-panel">
        <h2 className="portfolio-title">{copy.experience.title}</h2>
        <ol className="mt-6">
          {copy.experience.items.map((item) => (
            <li key={item.role + item.organization} className="flex flex-wrap gap-x-6 gap-y-2 border-t py-6">
              <p className="flex-[0_0_160px] font-mono text-xs leading-7 text-muted-foreground">{item.period}</p>
              <div className="min-w-0 flex-[1_1_320px]">
                <h3 className="text-lg font-semibold leading-7">{item.role}</h3>
                <p className="mt-1 text-sm leading-6">{item.organization}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.summary}</p>
                <Disclosure label={copy.viewActivities} context={item.role} className="mt-1">
                  <ul className="list-disc space-y-2 pb-1 pl-5 text-sm leading-6 text-muted-foreground">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </Disclosure>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="portfolio-panel">
        <h2 id="stack-title" className="portfolio-title">{copy.skills.title}</h2>
        <div className="mt-6">
          <Table aria-labelledby="stack-title">
            <TableBody>
              {skillGroups.map((group) => (
                <TableRow key={group.title}>
                  <th scope="row" className="w-[28%] py-4 pr-3 text-left align-top font-semibold [overflow-wrap:anywhere]">
                    {group.title}
                  </th>
                  <TableCell className="px-0 align-top leading-5 text-muted-foreground">{group.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="portfolio-panel grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-12">
        <div>
          <h2 className="portfolio-title mb-6">{copy.education.title}</h2>
          <ul>
            {education.map((item) => (
              <li key={item.title} className="border-t py-3">
                <h3 className="font-semibold leading-6">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="portfolio-title mb-6">{copy.certifications.title}</h2>
          <CertificationList items={certifications.slice(0, VISIBLE_CERTIFICATIONS)} />
          {certifications.length > VISIBLE_CERTIFICATIONS ? (
            <Disclosure
              label={copy.viewAllCertifications.replace('{n}', String(certifications.length))}
              className="border-t pt-1"
            >
              <CertificationList items={certifications.slice(VISIBLE_CERTIFICATIONS)} />
            </Disclosure>
          ) : null}
        </div>
      </section>
    </div>
  );
}
