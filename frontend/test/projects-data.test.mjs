import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

// data/projects.ts is plain data plus types, so it can be transpiled and imported.
const { outputText } = ts.transpileModule(await read('data/projects.ts'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { projects } = await import(`data:text/javascript,${encodeURIComponent(outputText)}`);

const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
const featured = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);
const PROFILE_URL = /^https:\/\/github\.com\/mateusribeirocampos\/?$/;

test('every project has a short summary in both languages, without em dashes', () => {
  for (const project of projects) {
    for (const locale of ['en', 'pt-BR']) {
      assert.ok(project.summary?.[locale], `${project.slug} ${locale}`);
      assert.doesNotMatch(project.summary[locale], /[—–]/);
    }
  }
});

test('highlights are CVnoAlvo, Defensivo Certo and DSCommerce, in that order', () => {
  assert.deepEqual(featured.map((project) => project.slug), ['cvnoalvo', 'defensivo-certo', 'dscommerce']);
});

test('other work lists SYSMP, Dragenda and Santa Rita', () => {
  assert.deepEqual(
    projects.filter((project) => !project.featured).map((project) => project.slug),
    ['sysmp', 'dragenda', 'santa-rita'],
  );
});

test('private products expose a demo and no source link', () => {
  for (const slug of ['cvnoalvo', 'defensivo-certo']) {
    assert.equal(bySlug[slug].github, undefined, slug);
    assert.match(bySlug[slug].demo, /^https:\/\//);
  }
});

test('source links point to a repository, never to the GitHub profile', () => {
  for (const project of projects) {
    if (project.github) assert.doesNotMatch(project.github, PROFILE_URL, project.slug);
  }
  assert.equal(bySlug.sysmp.github, 'https://github.com/mateusribeirocampos/sysmp');
});

test('the DSCommerce demo opens the storefront, not the API root that returns 404', () => {
  assert.equal(bySlug.dscommerce.demo, 'https://dscommerce-frontend.vercel.app/catalogo');
});

test('every project image exists in public/', () => {
  for (const project of projects) {
    for (const image of [project.image, project.secondImage].filter(Boolean)) {
      assert.ok(existsSync(new URL(`../public${image}`, import.meta.url)), image);
    }
  }
});

test('the About page selected projects match the highlights in both languages', async () => {
  for (const locale of ['en', 'pt-BR']) {
    const source = JSON.parse(await read(`public/locales/${locale}/about.json`));
    const find = (node) =>
      node?.selectedProjects ??
      Object.values(node ?? {}).filter((v) => v && typeof v === 'object').map(find).find(Boolean);
    assert.deepEqual(
      find(source).items.map((item) => item.title),
      featured.map((project) => project.title),
      locale,
    );
  }
});

test('private products link to their public showcase repository', () => {
  for (const slug of ['cvnoalvo', 'defensivo-certo']) {
    assert.equal(bySlug[slug].showcase, `https://github.com/mateusribeirocampos/${slug}-showcase`);
  }
});
