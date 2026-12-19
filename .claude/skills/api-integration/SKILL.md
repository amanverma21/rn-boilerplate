---
name: api-integration
description: Connect a screen or feature to a backend endpoint end to end — typed model, service, query key, query or mutation hook, loading/error/empty UI, cache invalidation, tests. Use when the user gives an endpoint, a curl, a response sample, or says "hook this up to the API".
---

# API integration

1. Get the contract: method, path, params, body, response sample, error shape. If any is missing, ask; never guess field names.
2. Model the response in `models/*.interface.ts`. Optional fields are optional (`?`). For media use a typed object, not bare url strings. If the payload is untrusted or variable, add a zod schema and parse in the service.
3. Service: `export const getThingAsync = (id: string, signal?: AbortSignal) => http.get<IThing>(\`/things/${id}\`, { signal });`
4. Query key factory in `queryKeys`.
5. Hook:
   - Read: `useQuery({ queryKey, queryFn: ({ signal }) => getThingAsync(id, signal), enabled: !!id })`.
   - Write: `useMutation({ mutationFn, onSuccess: () => queryClient.invalidateQueries({ queryKey }) })`. Show `toast.success` on success and `toast.error(getErrorMessage(e))` on failure. Keep the action retryable by the user; no automatic retry.
6. UI: `ApiRequestBoundary` with a content-shaped skeleton; `EmptyState` for empty arrays; disable submit buttons with `loading` while pending.
7. Tests: service with mocked `global.fetch` if it transforms data; hook logic if non-trivial.
8. `yarn validate`.
