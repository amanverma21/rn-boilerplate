export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type QueryParams = Record<string, string | number | boolean | null | undefined>;

/** Standard backend envelope. Responses in this shape are unwrapped to `data`. */
export interface IApiEnvelope<T> {
  status: { success: boolean; code: number | string; message: string };
  data: T;
}

export interface IRequestOptions {
  params?: QueryParams;
  body?: unknown;
  headers?: Record<string, string>;
  /** Skip the Authorization header (login, public endpoints). */
  skipAuth?: boolean;
  timeoutMs?: number;
  /** Retries for idempotent requests on network / 5xx errors. Default 2 for GET, 0 otherwise. */
  retries?: number;
  signal?: AbortSignal;
  baseUrl?: string;
}
