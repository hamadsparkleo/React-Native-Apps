import axios, { type InternalAxiosRequestConfig } from 'axios';

import { API_BASE_URL, API_TIMEOUT_MS } from '../../constants/apiConfig';

function resolvedUrl(config: InternalAxiosRequestConfig): string {
  try {
    return axios.getUri(config);
  } catch {
    return `${config.baseURL ?? ''}${config.url ?? ''}`;
  }
}

/**
 * Shared Axios instance: base URL, timeouts, and default headers.
 * Add interceptors here (auth token, logging) as the app grows.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

if (__DEV__) {
  apiClient.interceptors.request.use((config) => {
    const method = (config.method ?? 'get').toUpperCase();
    const url = resolvedUrl(config);
    console.log('[API →]', method, url, {
      params: config.params,
      data: config.data,
    });
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => {
      const method = (response.config.method ?? 'get').toUpperCase();
      const url = resolvedUrl(response.config);
      console.log('[API ←]', method, url, {
        status: response.status,
        statusText: response.statusText,
        data: response.data,
      });
      return response;
    },
    (error: unknown) => {
      if (axios.isAxiosError(error)) {
        const cfg = error.config;
        const method = (cfg?.method ?? '?').toUpperCase();
        const url = cfg ? resolvedUrl(cfg) : '(unknown url)';
        console.log('[API ←]', method, url, {
          status: error.response?.status ?? null,
          statusText: error.response?.statusText,
          data: error.response?.data,
          message: error.message,
        });
      } else {
        console.log('[API ←]', 'ERROR', error);
      }
      return Promise.reject(error);
    },
  );
}

export default apiClient;
