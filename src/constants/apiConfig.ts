/**
 * Expo reads `EXPO_PUBLIC_*` from `.env` at build time.
 * Example: `EXPO_PUBLIC_API_BASE_URL=https://api.example.com`
 */
export const API_BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL ?? '').replace(
  /\/$/,
  '',
);

/** Request timeout in milliseconds */
export const API_TIMEOUT_MS = 30_000;

/** ZenQuotes API — today's quote */
export const ZEN_QUOTES_TODAY_URL = 'https://zenquotes.io/api/random';

/** ZenQuotes API — bulk random quotes (returns up to 50 per request) */
export const ZEN_QUOTES_BULK_URL = 'https://zenquotes.io/api/quotes';

/** Quotes shown per page on the quotes screen */
export const QUOTES_SCREEN_PAGE_SIZE = 10;
