---
paths:
  - '**/__tests__/**'
  - '**/*.test.ts'
  - '**/*.test.tsx'
---

# Tests

- Jest + React Native Testing Library. Tests live in `__tests__/` next to the code.
- Render with `renderWithProviders` from `@/test/render` (theme, safe area, fresh QueryClient).
- Query like a user: `getByRole('button', { name })`, `getByLabelText`, `getByText`. `testID` is a last resort.
- Assert behaviour (`toBeDisabled`, `toBeChecked`, `toBeOnTheScreen`, calls), not implementation or snapshots.
- Mock at the boundary: `global.fetch` for API tests, services for hook tests. Native modules are mocked in `jest.setup.ts`.
- Use fake timers for debounce / intervals; wrap state changes in `act`.
- What must be tested: pure utils, services' parsing, stores, hooks with logic, every shared UI primitive, every bug fix (regression test first).
- A test run must print no `console.error` / act warnings.
