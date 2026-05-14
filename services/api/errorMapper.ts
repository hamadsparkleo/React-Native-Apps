import axios, { type AxiosError } from 'axios';

import { getFriendlyMessageForStatus, getNetworkFallbackMessage } from './statusMessages';
import type { ApiFailure, HttpOptions } from './types';

function extractServerMessage(data: unknown): string | undefined {
  if (data == null) {
    return undefined;
  }
  if (typeof data === 'string') {
    const t = data.trim();
    return t.length > 0 ? t : undefined;
  }
  if (typeof data !== 'object') {
    return undefined;
  }
  const o = data as Record<string, unknown>;

  if (typeof o.message === 'string' && o.message.trim()) {
    return o.message.trim();
  }
  if (typeof o.error === 'string' && o.error.trim()) {
    return o.error.trim();
  }
  if (typeof o.detail === 'string' && o.detail.trim()) {
    return o.detail.trim();
  }
  if (Array.isArray(o.errors)) {
    const parts = o.errors
      .map((e) => {
        if (typeof e === 'string') {
          return e;
        }
        if (e && typeof e === 'object' && 'message' in e && typeof (e as { message: unknown }).message === 'string') {
          return (e as { message: string }).message;
        }
        return null;
      })
      .filter((x): x is string => Boolean(x));
    if (parts.length) {
      return parts.join(' ');
    }
  }
  return undefined;
}

function resolveMessage(
  status: number | null,
  source: NonNullable<HttpOptions['errorMessageSource']>,
  serverMessage: string | undefined,
): string {
  if (source === 'friendly') {
    return status != null ? getFriendlyMessageForStatus(status) : getNetworkFallbackMessage();
  }
  if (source === 'server') {
    return serverMessage ?? (status != null ? getFriendlyMessageForStatus(status) : getNetworkFallbackMessage());
  }
  // mixed
  if (serverMessage) {
    return serverMessage;
  }
  return status != null ? getFriendlyMessageForStatus(status) : getNetworkFallbackMessage();
}

export function mapAxiosErrorToFailure(
  error: AxiosError<unknown>,
  options?: HttpOptions,
): ApiFailure {
  const source = options?.errorMessageSource ?? 'mixed';
  const status = error.response?.status ?? null;
  const payload = error.response?.data;
  const serverMessage = extractServerMessage(payload);

  let message: string;
  if (!error.response) {
    message =
      source === 'friendly'
        ? getNetworkFallbackMessage()
        : serverMessage ?? getNetworkFallbackMessage();
  } else {
    message = resolveMessage(status, source, serverMessage);
  }

  const failure: ApiFailure = {
    ok: false,
    status,
    message,
    statusText: error.response?.statusText,
  };

  if (options?.includeErrorPayload) {
    failure.serverPayload = payload;
  }

  return failure;
}

export function mapUnknownErrorToFailure(error: unknown, options?: HttpOptions): ApiFailure {
  if (axios.isAxiosError(error)) {
    return mapAxiosErrorToFailure(error, options);
  }

  const message =
    options?.errorMessageSource === 'friendly'
      ? getFriendlyMessageForStatus(null)
      : error instanceof Error && error.message.trim()
        ? error.message.trim()
        : getFriendlyMessageForStatus(null);

  return {
    ok: false,
    status: null,
    message,
    ...(options?.includeErrorPayload ? { serverPayload: error } : {}),
  };
}
