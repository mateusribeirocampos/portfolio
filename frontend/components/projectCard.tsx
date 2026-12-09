import Link from 'next/link';

import { Button } from '@/components/ui/button';
import type { Project, ProjectLocale } from '@/data/projects';

export interface ProjectCardLabels {
  stackLabel: string;
  architectureLabel: string;
  technicalDetails: string;
  sourceCode: string;
  showcase: string;
  liveDemo: string;
}

const MAX_VISIBLE_TAGS = 4;

/** Two layers: the summary is always visible, the details open on demand. */
export function ProjectCard({
  project,
  index,
  locale,
  labels,
}: {
  project: Project;
  index: number;
  locale: ProjectLocale;
  labels: ProjectCardLabels;
}) {
  return (
    <article id={project.slug} className="scroll-mt-24 rounded-md border bg-background p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="portfolio-kicker">
          {String(index).padStart(2, '0')} / {project.kind[locale]}
        </p>
        <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
          {project.status[locale]}
        </p>
      </div>

      <h3 className="mt-4 text-2xl font-semibold leading-8">{project.title}</h3>
      <p className="mt-2 leading-7 text-muted-foreground">{project.summary[locale]}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={labels.stackLabel}>
        {project.tags.slice(0, MAX_VISIBLE_TAGS).map((tag) => (
          <li key={tag} data-tag className="rounded-md bg-secondary px-2 py-1 font-mono text-xs text-secondary-foreground">
            {tag}
          </li>
        ))}
      </ul>

      {project.demo || project.github || project.showcase ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {project.demo ? (
            <Button asChild size="lg" className="px-5">
              <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                {labels.liveDemo}
                <span className="sr-only">: {project.title}</span>
              </Link>
            </Button>
          ) : null}
          {project.github ? (
            <Button asChild variant="outline" size="lg" className="px-5">
              <Link href={project.github} target="_blank" rel="noopener noreferrer">
                {labels.sourceCode}
                <span className="sr-only">: {project.title}</span>
              </Link>
            </Button>
          ) : null}
          {project.showcase ? (
            <Button asChild variant="outline" size="lg" className="px-5">
              <Link href={project.showcase} target="_blank" rel="noopener noreferrer">
                {labels.showcase}
                <span className="sr-only">: {project.title}</span>
              </Link>
            </Button>
          ) : null}
        </div>
      ) : null}

      <details className="mt-5 border-t">
        <summary className="cursor-pointer py-3 text-sm font-medium leading-5">
          {labels.technicalDetails}
        </summary>

        <p className="text-sm leading-6 text-muted-foreground">{project.description[locale]}</p>

        {project.architecture ? (
          <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs" aria-label={labels.architectureLabel}>
            {project.architecture.map((stage, position) => (
              <li key={stage} className="flex items-center gap-2">
                {position > 0 ? (
                  <span className="text-muted-foreground" aria-hidden="true">
                    →
                  </span>
                ) : null}
                {stage}
              </li>
            ))}
          </ol>
        ) : null}

        {project.evidence ? (
          <dl className="mt-4 border-t">
            {project.evidence.map((item) => (
              <div key={item.label[locale]} className="grid gap-1 border-b py-3 min-[480px]:grid-cols-[100px_1fr] min-[480px]:gap-3">
                <dt className="font-mono text-xs font-semibold leading-6">{item.label[locale]}</dt>
                <dd className="text-sm leading-6 text-muted-foreground">{item.value[locale]}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </details>
    </article>
  );
}
