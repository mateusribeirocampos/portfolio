import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const PROFILE_URL = /https:\/\/github\.com\/mateusribeirocampos\/?['"]/;

test('every project has a short summary in both languages, without em dashes', async () => {
  const source = await read('data/projects.ts');
  const slugs = source.match(/slug: '/g) ?? [];
  const summaries = [...source.matchAll(/summary: \{\s*en: (["'])(.+?)\1,\s*'pt-BR': (["'])(.+?)\3,\s*\}/g)];
  assert.equal(summaries.length, slugs.length);
  for (const match of summaries) assert.doesNotMatch(match[2] + match[4], /[—–]/);
});

test('no project "source code" link points to the GitHub profile', async () => {
  assert.doesNotMatch(await read('data/projects.ts'), new RegExp(`github: '${PROFILE_URL.source}`));
  for (const locale of ['en', 'pt-BR']) {
    assert.doesNotMatch(
      await read(`public/locales/${locale}/about.json`),
      new RegExp(`"href": "${PROFILE_URL.source}`),
    );
  }
});
