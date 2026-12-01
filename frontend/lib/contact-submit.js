/**
 * Sends the contact form. Every failure throws an Error whose message is safe to
 * show: the server's own message when it sends one, otherwise the localized fallback.
 *
 * @param {object} options
 * @param {string | undefined} options.apiUrl
 * @param {{ name: string, email: string, message: string }} options.form
 * @param {string} options.fallbackMessage
 * @param {typeof fetch} [options.fetchImpl]
 */
export async function submitContact({ apiUrl, form, fallbackMessage, fetchImpl = fetch }) {
  if (!apiUrl) {
    throw new Error(fallbackMessage);
  }

  let response;
  try {
    response = await fetchImpl(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
  } catch {
    throw new Error(fallbackMessage);
  }

  if (response.ok) {
    return;
  }

  const body = await response.json().catch(() => null);
  const message = [body?.message].flat().filter(Boolean).join(', ');
  throw new Error(message || fallbackMessage);
}
