/**
 * Normalized quote from the public quote API shape `{ q, a, h }`.
 * All fields are always strings (empty when missing or wrong type).
 */
export type Quote = {
  readonly text: string;
  readonly author: string;
  readonly html: string;
};

/** Raw item shape as returned by the API (all optional for parsing). */
export type QuoteApiDto = {
  q?: unknown;
  a?: unknown;
  h?: unknown;
};

function asNonEmptyString(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Parses a single API object into a {@link Quote}.
 * Returns `null` if `raw` is not a non-array object (e.g. `null`, number, array).
 */
export function parseQuoteApiItem(raw: unknown): Quote | null {
  if (!isPlainObject(raw)) {
    return null;
  }

  const text = asNonEmptyString(raw.q);
  const author = asNonEmptyString(raw.a);
  const html = asNonEmptyString(raw.h);

  if (text === '' && author === '' && html === '') {
    return null;
  }

  return {
    text,
    author,
    html,
  };
}

/**
 * Parses the quote API response: a JSON array of `{ q, a, h }` items.
 * Non-objects and `null` entries are skipped. Order is preserved.
 */
export function parseQuoteApiResponse(raw: unknown): Quote[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const out: Quote[] = [];
  for (const item of raw) {
    const parsed = parseQuoteApiItem(item);
    if (parsed !== null) {
      out.push(parsed);
    }
  }
  return out;
}
