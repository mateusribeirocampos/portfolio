'use client';

import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { submitContact } from '@/lib/contact-submit';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ContactCopy {
  title: string;
  description: string;
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    error: string;
  };
  social: {
    title: string;
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}

export function ContactContent({ copy }: { copy: ContactCopy }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await submitContact({ apiUrl: API_URL, form, fallbackMessage: copy.form.error });
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : copy.form.error);
    }
  };

  const channels = [
    { label: copy.social.github, handle: 'mateusribeirocampos', href: 'https://github.com/mateusribeirocampos' },
    {
      label: copy.social.linkedin,
      handle: 'mateus-ribeiro-de-campos-6a135331',
      href: 'https://www.linkedin.com/in/mateus-ribeiro-de-campos-6a135331',
    },
    { label: copy.social.twitter, handle: '@MateusR1Campos', href: 'https://x.com/MateusR1Campos' },
    { label: copy.social.email, handle: 'matcamp1981@gmail.com', href: 'mailto:matcamp1981@gmail.com' },
  ];

  return (
    <div className="portfolio-page">
      <section className="portfolio-panel">
        <h1 className="text-[clamp(32px,5vw,48px)] font-semibold leading-[1.1]">{copy.title}</h1>
        <p className="mt-4 max-w-[640px] leading-7 text-muted-foreground">{copy.description}</p>

        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] items-start gap-12">
          <div>
            {/* Always rendered, so screen readers announce the content added to it. */}
            <div role="status">
              {status === 'success' ? (
                <Alert role={undefined}>
                  <AlertTitle>{copy.form.successTitle}</AlertTitle>
                  <AlertDescription>
                    <p>{copy.form.successMessage}</p>
                    <Button variant="outline" size="lg" className="mt-4 px-5" onClick={() => setStatus('idle')}>
                      {copy.form.sendAnother}
                    </Button>
                  </AlertDescription>
                </Alert>
              ) : null}
            </div>

            {status !== 'success' ? (
              <form className="flex flex-col gap-4" onSubmit={handleSubmit} method="post">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">{copy.form.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    className="h-11 text-base sm:text-sm"
                    placeholder={copy.form.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">{copy.form.email}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="h-11 text-base sm:text-sm"
                    placeholder={copy.form.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">{copy.form.message}</Label>
                  <Textarea
                    id="message"
                    name="message"
                    className="min-h-[160px] text-base sm:text-sm"
                    placeholder={copy.form.messagePlaceholder}
                    value={form.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={2000}
                  />
                </div>

                {/* Default variant on purpose: the destructive one has low contrast in the dark theme. */}
                {status === 'error' ? (
                  <Alert>
                    <AlertDescription>{errorMsg}</AlertDescription>
                  </Alert>
                ) : null}

                <Button size="lg" className="w-full" type="submit" disabled={status === 'loading'}>
                  {status === 'loading' ? copy.form.sending : copy.form.send}
                </Button>
              </form>
            ) : null}
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold">{copy.social.title}</h2>
            <ul>
              {channels.map((channel) => (
                <li key={channel.href} className="border-t">
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="group flex min-h-[52px] flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2"
                  >
                    <span className="text-sm font-semibold">{channel.label}</span>
                    <span className="font-mono text-xs text-muted-foreground underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">
                      {channel.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
