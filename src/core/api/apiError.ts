export type ApiErrorKind = 'network' | 'timeout' | 'http' | 'application' | 'parse' | 'aborted';

export class ApiError extends Error {
  override readonly name = 'ApiError';

  constructor(
    message: string,
    readonly kind: ApiErrorKind,
    readonly status = 0,
    readonly code?: string | number,
    readonly body?: unknown
  ) {
    super(message);
  }

  get isUnauthorized() {
    return this.status === 401;
  }

  /** Safe to retry automatically (only for idempotent requests). */
  get isRetryable() {
    return (
      this.kind === 'network' ||
      this.kind === 'timeout' ||
      this.status === 429 ||
      this.status >= 500
    );
  }
}

export const isApiError = (e: unknown): e is ApiError => e instanceof ApiError;

export const GENERIC_ERROR_MESSAGE = 'Something went wrong. Please try again.';

/** User-facing message; never leaks raw technical errors. */
export const getErrorMessage = (e: unknown): string => {
  if (isApiError(e)) {
    switch (e.kind) {
      case 'network':
        return 'No internet connection. Check your network and try again.';
      case 'timeout':
        return 'The request took too long. Please try again.';
      default:
        return e.message || GENERIC_ERROR_MESSAGE;
    }
  }
  return GENERIC_ERROR_MESSAGE;
};
