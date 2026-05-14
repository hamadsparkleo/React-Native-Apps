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
