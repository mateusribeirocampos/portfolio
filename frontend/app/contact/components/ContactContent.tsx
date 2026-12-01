'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import Link from 'next/link';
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

  return (
    <div className="container mx-auto px-[15px] py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-12">
          <h1 className="text-3xl font-bold">{copy.title}</h1>
          <p className="text-muted-foreground">{copy.description}</p>
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] gap-12">
          <div>
            {status === 'success' ? (
              <div className="rounded-lg border border-green-500 bg-green-50 dark:bg-green-950 p-6 text-center space-y-2">
                <p className="text-green-700 dark:text-green-300 font-semibold text-lg">
                  {copy.form.successTitle}
                </p>
                <p className="text-green-600 dark:text-green-400 text-sm">
                  {copy.form.successMessage}
                </p>
                <Button variant="outline" className="mt-4" onClick={() => setStatus('idle')}>
                  {copy.form.sendAnother}
                </Button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit} method="post">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    {copy.form.name}
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={copy.form.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    {copy.form.email}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={copy.form.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    {copy.form.message}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={copy.form.messagePlaceholder}
                    value={form.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={2000}
                  />
                </div>

                {status === 'error' && (
                  <p className="text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
                )}

                <Button className="w-full" type="submit" disabled={status === 'loading'}>
                  {status === 'loading' ? copy.form.sending : copy.form.send}
                </Button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">{copy.social.title}</h2>
              <div className="flex gap-4">
                <Button asChild variant="outline" size="icon">
                  <Link href="https://github.com/mateusribeirocampos" target="_blank" rel="noopener noreferrer" aria-label={copy.social.github}>
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="icon">
                  <Link href="https://www.linkedin.com/in/mateus-ribeiro-de-campos-6a135331/" target="_blank" rel="noopener noreferrer" aria-label={copy.social.linkedin}>
                    <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="icon">
                  <Link href="https://x.com/MateusR1Campos" target="_blank" rel="noopener noreferrer" aria-label={copy.social.twitter}>
                    <FaXTwitter className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
