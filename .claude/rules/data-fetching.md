---
paths:
  - '**/services/**'
  - '**/hooks/**'
  - 'src/core/api/**'
  - 'src/core/query/**'
---

# API and data fetching

Services:

```ts
export const fetchOrdersAsync = (page: number, signal?: AbortSignal) =>
  http.get<IOrder[]>('/orders', { params: { page }, signal });
```

- Only `http` from `@/core/api`. Never `fetch`, never axios.
- Always type the response generic. Envelope responses `{ status, data }` are unwrapped automatically.
- Services are plain async functions: no React, no stores (auth refresh excepted), no toasts.

Hooks:

- Reads: `useQuery` with a key from `queryKeys` in `src/core/query/queryClient.ts` (add a factory per feature). Pass `signal` through for cancellation.
- Writes: `useMutation`. Never auto-retry writes (the first may have succeeded). Invalidate or update affected queries in `onSuccess`.
- Errors shown to users go through `getErrorMessage(error)`; never render `error.message` from unknown errors.
- Screens use `ApiRequestBoundary` for pending / error / data. Keep showing cached data during refetch.
- Use `enabled` for dependent queries, `refetchInterval` for polling, `useRefreshOnFocus(refetch)` for screens that must be fresh when revisited.
- Optimistic updates: `onMutate` snapshot + `onError` rollback + `onSettled` invalidate.
- Read nested API fields with optional chaining and default arrays before mapping.
