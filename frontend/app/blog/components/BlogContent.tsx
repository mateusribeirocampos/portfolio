import Image from 'next/image';

import type { BlogPost } from '@/data/blog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { getBlogCardMediaState } from '@/lib/blog-card-media';

interface BlogCopy {
  title: string;
  description: string;
  readMore: string;
  fallbackRemoteFailed: string;
  fallbackNoLocalizedRemotePosts: string;
}

interface BlogContentProps {
  copy: BlogCopy;
  locale: 'en' | 'pt-BR';
  posts: BlogPost[];
  isFallback?: boolean;
  fallbackReason?: 'remote_request_failed' | 'no_matching_remote_posts' | null;
}

function isExternalUrl(url: string) {
  return /^https?:\/\//.test(url);
}

function formatPostDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === 'pt-BR' ? 'pt-BR' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`));
}

/** Remote covers use a plain <img>; local ones go through next/image. */
function PostCover({ image }: { image: string }) {
  const mediaState = getBlogCardMediaState(image);

  return (
    <div className="relative aspect-[16/10] w-full self-start overflow-hidden rounded-md bg-muted sm:w-[200px] sm:flex-none">
      {mediaState === 'local' ? (
        <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 230px" className="object-cover" />
      ) : null}
      {mediaState === 'remote' ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : null}
    </div>
  );
}

export function BlogContent({
  copy,
  locale,
  posts,
  isFallback = false,
  fallbackReason = null,
}: BlogContentProps) {
  return (
    <div className="portfolio-page">
      <section className="portfolio-panel">
        <h1 className="text-[clamp(32px,5vw,48px)] font-semibold leading-[1.1]">{copy.title}</h1>
        <p className="mt-4 max-w-[640px] leading-7 text-muted-foreground">{copy.description}</p>

        {isFallback ? (
          <Alert role="status" className="mt-6">
            <AlertDescription>
              {fallbackReason === 'remote_request_failed'
                ? copy.fallbackRemoteFailed
                : copy.fallbackNoLocalizedRemotePosts}
            </AlertDescription>
          </Alert>
        ) : null}

        <div className="mt-6">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col gap-4 border-t py-6 sm:flex-row sm:gap-6">
              <PostCover image={post.image} />
              <div className="min-w-0 flex-1">
                <time dateTime={post.date} className="font-mono text-xs text-muted-foreground">
                  {formatPostDate(post.date, locale)}
                </time>
                <h2 className="mt-2 text-xl font-semibold leading-7">{post.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.description}</p>
                <a
                  href={post.url}
                  target={isExternalUrl(post.url) ? '_blank' : undefined}
                  rel={isExternalUrl(post.url) ? 'noreferrer' : undefined}
                  className="mt-1 inline-flex min-h-[44px] items-center text-sm font-medium underline underline-offset-4"
                >
                  {copy.readMore}
                  <span className="sr-only">: {post.title}</span>
                  <span aria-hidden="true" className="ml-1">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
