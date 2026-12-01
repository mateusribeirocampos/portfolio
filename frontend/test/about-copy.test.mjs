import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = async (locale) =>
  JSON.parse(await readFile(new URL(`../public/locales/${locale}/about.json`, import.meta.url), 'utf8')).about;

const LABELS = ['viewProjects', 'moreAbout', 'viewActivities', 'viewAllCertifications'];

test('the About page labels exist in both languages, without em dashes', async () => {
  for (const locale of ['en', 'pt-BR']) {
    const about = await read(locale);
    for (const key of LABELS) {
      assert.ok(about[key], `${locale} ${key}`);
      assert.doesNotMatch(about[key], /[—–]/);
    }
    assert.match(about.viewAllCertifications, /\{n\}/);
  }
});

test('About data that left the screen is kept for the machine-readable view', async () => {
  for (const locale of ['en', 'pt-BR']) {
    const about = await read(locale);
    assert.ok(about.subtitle, locale);
    assert.ok(about.hero.badges.length, locale);
    assert.ok(about.selectedProjects.items.length, locale);
  }
});
