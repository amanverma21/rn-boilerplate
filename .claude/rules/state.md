---
paths:
  - 'src/stores/**'
  - '**/stores/**'
  - '**/hooks/**'
---

# State

| Kind                     | Where                                          |
| ------------------------ | ---------------------------------------------- |
| Server data              | TanStack Query cache — never copy into a store |
| Global client state      | Zustand in `src/stores/`                       |
| Feature client state     | Zustand in `modules/<m>/stores/`               |
| Screen / component state | `useState` / `useReducer` in the hook          |
| Tokens and secrets       | `secureStorage` only                           |
| Small persisted prefs    | Zustand `persist` + `zustandStorage` (MMKV)    |

- Select narrowly: `useAuthStore(s => s.user)`, not `useAuthStore()` (re-renders on every change). For several fields use `useShallow`.
- Persisted stores: set `version`, use `partialize` to persist only what must survive restarts, and add a `migrate` when the shape changes.
- Outside React use `useXStore.getState()`.
- On logout: clear auth store, `queryClient.clear()`, reset analytics, and reset any user-scoped store.
