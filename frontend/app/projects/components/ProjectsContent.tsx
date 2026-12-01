import Link from 'next/link';

import { ProjectCard, type ProjectCardLabels } from '@/components/projectCard';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { projects, type ProjectLocale } from '@/data/projects';

interface ProjectsCopy extends ProjectCardLabels {
  eyebrow: string;
  title: string;
  pTitle: string;
  featuredTitle: string;
  featuredDescription: string;
  otherTitle: string;
}

const PANEL = 'rounded-md border bg-background p-[clamp(20px,5vw,48px)]';
const TEXT_LINK = 'inline-flex min-h-[44px] items-center text-sm font-medium underline underline-offset-4';

export function ProjectsContent({ copy, locale }: { copy: ProjectsCopy; locale: ProjectLocale }) {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <div className="mx-auto flex w-full max-w-[1056px] flex-col gap-[clamp(24px,4vw,48px)] px-4 py-[clamp(16px,4vw,48px)]">
      <header className={PANEL}>
        <p className="portfolio-kicker">{copy.eyebrow}</p>
        <h1 className="mt-4 max-w-[720px] text-[clamp(32px,5vw,48px)] font-semibold leading-[1.1]">
          {copy.title}
        </h1>
        <p className="mt-4 max-w-[640px] leading-7 text-muted-foreground">{copy.pTitle}</p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,640px)]">
        <div className="flex flex-col gap-3 self-start rounded-md border bg-background p-6">
          <h2 className="text-[clamp(24px,3.4vw,30px)] font-semibold leading-tight">{copy.featuredTitle}</h2>
          <p className="leading-7 text-muted-foreground">{copy.featuredDescription}</p>
          <span className="font-mono text-xs text-muted-foreground">
            {String(featuredProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          {featuredProjects.map((project, position) => (
            <ProjectCard key={project.slug} project={project} index={position + 1} locale={locale} labels={copy} />
          ))}
        </div>
      </section>

      <section className={PANEL}>
        <h2 className="text-[clamp(24px,3.4vw,30px)] font-semibold leading-tight">{copy.otherTitle}</h2>
        <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {otherProjects.map((project) => (
            <Card key={project.slug} className="flex flex-col justify-between bg-background shadow-none">
              <CardHeader>
                <p className="portfolio-kicker">{project.kind[locale]}</p>
                <CardTitle className="text-xl leading-7">{project.title}</CardTitle>
                <CardDescription className="leading-6">{project.summary[locale]}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </CardContent>
              <CardFooter className="flex-wrap gap-5">
                {project.demo ? (
                  <Link href={project.demo} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                    {copy.liveDemo}
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                ) : null}
                {project.github ? (
                  <Link href={project.github} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                    {copy.sourceCode}
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
