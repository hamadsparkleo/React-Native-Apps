import type { AxiosRequestConfig } from 'axios';

import apiClient from './client';
import { mapUnknownErrorToFailure } from './errorMapper';
import type { ApiResult, HttpOptions } from './types';

/**
 * GET request. `url` may be absolute or relative to `API_BASE_URL`.
 *
 * @returns `ApiResult<T>` — check `result.ok` before using `result.data`.
 */
export async function apiGet<T>(
  url: string,
  config?: AxiosRequestConfig,
  httpOptions?: HttpOptions,
): Promise<ApiResult<T>> {
  try {
    const response = await apiClient.get<T>(url, config,);
    return {
      ok: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    return mapUnknownErrorToFailure(error, httpOptions);
  }
}

/**
 * POST request with optional JSON body.
 */
export async function apiPost<TResponse, TBody = unknown>(
  url: string,
  body?: TBody,
  config?: AxiosRequestConfig,
  httpOptions?: HttpOptions,
): Promise<ApiResult<TResponse>> {
  try {
    const response = await apiClient.post<TResponse>(url, body, config);
    return {
      ok: true,
      status: response.status,
      data: response.data,
    };
  } catch (error) {
    return mapUnknownErrorToFailure(error, httpOptions);
  }
}
