export type ApiFieldErrors = Record<string, string | string[]>;

export interface ApiErrorOptions {
  status?: number;
  code?: string;
  fieldErrors?: ApiFieldErrors;
  details?: unknown;
  cause?: unknown;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly fieldErrors: ApiFieldErrors;
  readonly details?: unknown;

  constructor(message: string, options: ApiErrorOptions = {}) {
    super(message, { cause: options.cause });

    this.name = 'ApiError';
    this.status = options.status ?? 0;
    this.code = options.code;
    this.fieldErrors = options.fieldErrors ?? {};
    this.details = options.details;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
