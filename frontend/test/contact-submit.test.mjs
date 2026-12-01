import test from 'node:test';
import assert from 'node:assert/strict';

import { submitContact } from '../lib/contact-submit.js';

const FALLBACK = 'localized fallback';
const form = { name: 'Ana', email: 'ana@example.com', message: 'Hello there, testing.' };
const base = { apiUrl: 'https://api.test', form, fallbackMessage: FALLBACK };

test('submitContact posts the form as JSON and resolves on success', async () => {
  const calls = [];
  await submitContact({
    ...base,
    fetchImpl: async (url, options) => {
      calls.push([url, options]);
      return new Response(null, { status: 201 });
    },
  });
  assert.equal(calls[0][0], 'https://api.test/api/contact');
  assert.equal(calls[0][1].method, 'POST');
  assert.deepEqual(JSON.parse(calls[0][1].body), form);
});

test('submitContact never calls fetch without an API URL', async () => {
  let called = false;
  await assert.rejects(
    submitContact({ ...base, apiUrl: undefined, fetchImpl: async () => { called = true; } }),
    { message: FALLBACK },
  );
  assert.equal(called, false);
});

test('submitContact shows the fallback when the error body is not JSON', async () => {
  await assert.rejects(
    submitContact({ ...base, fetchImpl: async () => new Response('<html>502</html>', { status: 502 }) }),
    { message: FALLBACK },
  );
});

test('submitContact keeps the server message, including validation lists', async () => {
  const reply = (message) => async () => new Response(JSON.stringify({ message }), { status: 400 });
  await assert.rejects(submitContact({ ...base, fetchImpl: reply('Too many requests') }), {
    message: 'Too many requests',
  });
  await assert.rejects(submitContact({ ...base, fetchImpl: reply(['first', 'second']) }), {
    message: 'first, second',
  });
});

test('submitContact hides raw network errors behind the fallback', async () => {
  await assert.rejects(
    submitContact({ ...base, fetchImpl: async () => { throw new TypeError('Failed to fetch'); } }),
    { message: FALLBACK },
  );
});
