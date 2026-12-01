import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import {
  SWARM_LIFETIME_SECONDS,
  advanceAge,
  canRunSwarm,
  pursuit,
  readSwarmHidden,
  squashBugs,
  writeSwarmHidden,
} from '../lib/bug-swarm-logic.js';

const bugs = [{ id: 'a', x: 100, y: 100 }, { id: 'b', x: 300, y: 100 }, { id: 'c', x: 200, y: 400 }];
const ids = (list) => list.map((bug) => bug.id);

test('a click squashes the bug under it and leaves the others', () => {
  const { alive, squashed } = squashBugs(bugs, { x: 110, y: 108 }, 22);
  assert.deepEqual(ids(squashed), ['a']);
  assert.deepEqual(ids(alive), ['b', 'c']);
});

test('a click far from every bug removes nothing', () => {
  assert.deepEqual(squashBugs(bugs, { x: 200, y: 200 }, 22).squashed, []);
});

const bug = { x: 100, y: 100, orbit: 0, radius: 34 };

test('without a mouse position a bug is free to wander', () => {
  assert.deepEqual(pursuit(bug, null, 22), { mode: 'wander' });
});

test('a bug heads to its own spot around the cursor, never onto it', () => {
  assert.deepEqual(pursuit(bug, { x: 400, y: 300 }, 22), { mode: 'follow', x: 434, y: 300 });
});

test('a bug under the cursor holds still, so it can be clicked', () => {
  assert.deepEqual(pursuit(bug, { x: 110, y: 105 }, 22), { mode: 'hold' });
});

test('the resting distance around the cursor is outside the holding area', () => {
  assert.equal(pursuit({ x: 134, y: 100, orbit: 0, radius: 34 }, { x: 100, y: 100 }, 22).mode, 'follow');
});

test('the swarm lives 20 seconds of visible animation', () => {
  assert.equal(SWARM_LIFETIME_SECONDS, 20);
  assert.equal(advanceAge(1, 16), 1.016);
  // A long gap (hidden tab, sleeping computer) must not use up the lifetime at once.
  assert.equal(advanceAge(1, 60_000), 1.25);
});

const media = (matching) => (query) => ({ matches: matching.includes(query) });

test('the swarm runs only with a mouse and without reduced motion', () => {
  assert.equal(canRunSwarm(media(['(pointer: fine)'])), true);
  assert.equal(canRunSwarm(media([])), false);
  assert.equal(canRunSwarm(media(['(pointer: fine)', '(prefers-reduced-motion: reduce)'])), false);
});

test('the choice to hide the bugs is remembered', () => {
  const data = new Map();
  const storage = { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
  assert.equal(readSwarmHidden(() => storage), false);
  writeSwarmHidden(() => storage, true);
  assert.equal(readSwarmHidden(() => storage), true);
  writeSwarmHidden(() => storage, false);
  assert.equal(readSwarmHidden(() => storage), false);
});

test('blocked browser storage never breaks the page', () => {
  const blocked = () => { throw new Error('SecurityError'); };
  assert.equal(readSwarmHidden(blocked), false);
  assert.doesNotThrow(() => writeSwarmHidden(blocked, true));
});

test('the swarm is mounted on the Home page only', async () => {
  const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  assert.match(await read('app/page.tsx'), /<BugSwarm\b/);
  assert.doesNotMatch(await read('components/layout-client.tsx'), /BugSwarm|bugSwarm/);
});
