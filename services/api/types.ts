import type { AxiosRequestConfig } from 'axios';

/** How the `message` field is chosen when `ok` is false */
export type ErrorMessageSource =
  /** Always use the mapped catalog (and network fallback). */
  | 'friendly'
  /** Prefer a parseable message from the response body; otherwise fall back to friendly. */
  | 'server'
  /** Use server body when it yields a message; otherwise friendly (recommended default). */
  | 'mixed';

export type HttpOptions = {
  errorMessageSource?: ErrorMessageSource;
  /** When true, failed responses include `serverPayload` (usually `response.data`). */
  includeErrorPayload?: boolean;
};

export type ApiSuccess<T> = {
  ok: true;
  status: number;
  data: T;
};

export type ApiFailure = {
  ok: false;
  status: number | null;
  message: string;
  /** HTTP status text when Axios provides it */
  statusText?: string;
  serverPayload?: unknown;
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export function isApiSuccess<T>(result: ApiResult<T>): result is ApiSuccess<T> {
  return result.ok === true;
}

/** Axios config only (pass to GET/POST as the config argument). */
export type ApiRequestConfig = AxiosRequestConfig;
