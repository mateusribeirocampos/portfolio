import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const HANDLE = 'mateus-ribeiro-de-campos-6a135331';
const URL_TEXT = `https://www.linkedin.com/in/${HANDLE}`;

const FILES = [
  'lib/portfolio-machine-content.js',
  'lib/seo.ts',
  'app/contact/components/ContactContent.tsx',
  'components/machine-readable-portfolio.tsx',
  'components/footer.tsx',
  '../README.md',
];

test('every LinkedIn address is the exact profile address', async () => {
  for (const file of FILES) {
    const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
    const found = source.match(/linkedin\.com\/in\/[\w%-]+\/?/g) ?? [];
    assert.ok(found.length, file);
    for (const address of found) assert.equal(address, `linkedin.com/in/${HANDLE}`, file);
    for (const full of source.match(/https?:\/\/[\w.]*linkedin\.com\/in\/[\w%-]+/g) ?? []) {
      assert.equal(full, URL_TEXT, file);
    }
  }
});

test('the handle shown on the Contact page is the complete one', async () => {
  const source = await readFile(new URL('../app/contact/components/ContactContent.tsx', import.meta.url), 'utf8');
  assert.match(source, new RegExp(`handle: '${HANDLE}'`));
});
