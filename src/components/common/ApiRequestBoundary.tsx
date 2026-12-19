import { type ReactNode } from 'react';

import { getErrorMessage } from '@/core/api';

import { ApiRequestFailure } from './ApiRequestFailure';

export interface IApiRequestBoundaryProps<T> {
  data: T | undefined;
  isPending: boolean;
  error: unknown;
  onRetry: () => void;
  /** Content-shaped skeleton shown on first load. */
  skeleton: ReactNode;
  children: (data: T) => ReactNode;
}

/**
 * Loading / error / content switch for any query.
 * Keeps showing stale data during background refetches and refetch errors.
 */
export function ApiRequestBoundary<T>({
  data,
  isPending,
  error,
  onRetry,
  skeleton,
  children,
}: IApiRequestBoundaryProps<T>) {
  if (data !== undefined) return <>{children(data)}</>;
  if (isPending) return <>{skeleton}</>;
  if (error) return <ApiRequestFailure message={getErrorMessage(error)} onRetry={onRetry} />;
  return null;
}
