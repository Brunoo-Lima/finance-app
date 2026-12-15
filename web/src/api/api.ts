import axios, { InternalAxiosRequestConfig } from 'axios';
import { ApiError, ApiFieldErrors } from './errors';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api/v1',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  config.headers.set('Accept', 'application/json');
  return config;
});

type ErrorBody = {
  message?: string;
  error?: string;
  code?: string;
  fieldErrors?: ApiFieldErrors;
  errors?: ApiFieldErrors;
  details?: unknown;
};

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<void> | null = null;

// Garante uma única chamada de refresh mesmo com várias requests dando 401 ao mesmo tempo
const refreshSession = (): Promise<void> => {
  refreshPromise ??= api
    .post('/auth/refresh')
    .then(() => undefined)
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
};

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError<ErrorBody>(error)) {
      return Promise.reject(error);
    }

    const response = error.response;
    const original = error.config as RetriableConfig | undefined;
    const isAuthRoute = original?.url?.startsWith('/auth/') ?? false;

    if (
      response?.status === 401 &&
      original &&
      !original._retry &&
      !isAuthRoute
    ) {
      original._retry = true;
      try {
        await refreshSession();
        return api(original);
      } catch {
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('api:unauthorized'));
        }
      }
    }

    const data = response?.data;
    return Promise.reject(
      new ApiError(data?.message ?? data?.error ?? '', {
        status: response?.status ?? 0,
        code: data?.code,
        fieldErrors: data?.fieldErrors ?? data?.errors ?? {},
        details: data?.details,
        cause: error,
      }),
    );
  },
);

export const createEventKey = () => {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
};
