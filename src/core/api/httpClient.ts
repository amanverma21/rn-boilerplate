import { env } from '@/config/env';
import { logger } from '@/core/logger/logger';

import { ApiError } from './apiError';
import {
  type HttpMethod,
  type IApiEnvelope,
  type IRequestOptions,
  type QueryParams,
} from './types';

type TokenProvider = () => string | null;
type RefreshHandler = () => Promise<boolean>;
type UnauthorizedHandler = () => void;

let getAccessToken: TokenProvider = () => null;
let refreshSession: RefreshHandler | null = null;
let onUnauthorized: UnauthorizedHandler = () => {};
let refreshInFlight: Promise<boolean> | null = null;

/** Wire auth into the client once, at startup (see stores/authStore). */
export const configureHttpClient = (config: {
  getAccessToken: TokenProvider;
  refreshSession?: RefreshHandler;
  onUnauthorized?: UnauthorizedHandler;
}) => {
  getAccessToken = config.getAccessToken;
  refreshSession = config.refreshSession ?? null;
  onUnauthorized = config.onUnauthorized ?? (() => {});
};

const buildUrl = (baseUrl: string, path: string, params?: QueryParams) => {
  const url = /^https?:\/\//.test(path)
    ? path
    : `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
  if (!params) return url;
  const query = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&');
  return query ? `${url}${url.includes('?') ? '&' : '?'}${query}` : url;
};

const isEnvelope = (body: unknown): body is IApiEnvelope<unknown> =>
  typeof body === 'object' &&
  body !== null &&
  'status' in body &&
  'data' in body &&
  typeof (body as { status: unknown }).status === 'object';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/** Exponential backoff with jitter: ~300ms, ~600ms, ~1200ms ... */
const backoff = (attempt: number) => 300 * 2 ** attempt + Math.random() * 100;

/** Single-flight refresh: concurrent 401s share one refresh call. */
const refreshOnce = async (): Promise<boolean> => {
  if (!refreshSession) return false;
  refreshInFlight ??= refreshSession()
    .catch(() => false)
    .finally(() => {
      refreshInFlight = null;
    });
  return refreshInFlight;
};

async function send(method: HttpMethod, path: string, options: IRequestOptions) {
  const { params, body, headers, skipAuth, signal, baseUrl = env.apiUrl } = options;
  const timeoutMs = options.timeoutMs ?? env.requestTimeoutMs;
  const url = buildUrl(baseUrl, path, params);

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const token = skipAuth ? null : getAccessToken();
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener('abort', onAbort);
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, {
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(isFormData || body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        'X-App-Version': env.appVersion,
        ...headers,
      },
      body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
    });

    const text = await response.text();
    let parsed: unknown = null;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        if (response.ok) throw new ApiError('Invalid server response', 'parse', response.status);
      }
    }
    return { response, parsed };
  } catch (e) {
    if (e instanceof ApiError) throw e;
    if (controller.signal.aborted) {
      throw timedOut
        ? new ApiError('Request timed out', 'timeout')
        : new ApiError('Request cancelled', 'aborted');
    }
    throw new ApiError('Network request failed', 'network');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options: IRequestOptions = {},
  isRetryAfterRefresh = false
): Promise<T> {
  const maxRetries = options.retries ?? (method === 'GET' ? 2 : 0);

  for (let attempt = 0; ; attempt++) {
    try {
      const { response, parsed } = await send(method, path, options);

      if (response.status === 401 && !options.skipAuth) {
        if (!isRetryAfterRefresh && (await refreshOnce())) {
          return request<T>(method, path, options, true);
        }
        onUnauthorized();
      }

      if (!response.ok) {
        const envelope = isEnvelope(parsed) ? parsed : null;
        throw new ApiError(
          envelope?.status.message || `Request failed (${response.status})`,
          'http',
          response.status,
          envelope?.status.code ?? response.status,
          parsed
        );
      }

      if (isEnvelope(parsed)) {
        if (parsed.status.success === false) {
          throw new ApiError(
            parsed.status.message,
            'application',
            response.status,
            parsed.status.code,
            parsed
          );
        }
        return parsed.data as T;
      }
      return parsed as T;
    } catch (e) {
      const err = e instanceof ApiError ? e : new ApiError(String(e), 'network');
      if (attempt < maxRetries && err.isRetryable) {
        await sleep(backoff(attempt));
        continue;
      }
      logger.warn(`API ${method} ${path} failed`, { kind: err.kind, status: err.status });
      throw err;
    }
  }
}

/**
 * The only way to talk to the backend. Services call these; components never do.
 * Envelope responses (`{ status, data }`) resolve to `data`; others resolve to the raw body.
 */
export const http = {
  get: <T>(path: string, options?: Omit<IRequestOptions, 'body'>) =>
    request<T>('GET', path, options),
  post: <T>(path: string, body?: unknown, options?: IRequestOptions) =>
    request<T>('POST', path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: IRequestOptions) =>
    request<T>('PUT', path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: IRequestOptions) =>
    request<T>('PATCH', path, { ...options, body }),
  delete: <T>(path: string, options?: IRequestOptions) => request<T>('DELETE', path, options),
};
