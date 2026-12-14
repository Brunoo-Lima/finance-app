import axios from 'axios';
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

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError<ErrorBody>(error)) {
      return Promise.reject(error);
    }

    const response = error.response;
    const data = response?.data;

    if (response?.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('api:unauthorized'));
    }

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
