---
name: write-tests
description: Write or fix Jest / React Native Testing Library tests for utils, services, stores, hooks and components using the project's test helpers. Use when asked to add tests, raise coverage, or reproduce a bug with a test.
---

# Writing tests

Read `.claude/rules/testing.md`.

- Components: `renderWithProviders(<X />)` from `@/test/render`; query by role/label/text; `fireEvent.press`; assert with `toBeOnTheScreen`, `toBeDisabled`, `toBeChecked`, `toBeSelected`, `toBeBusy`.
- Hooks: `renderHook` from `@testing-library/react-native`; for hooks using queries, pass `wrapper` built from `createTestQueryClient()`.
- Services / http: mock `global.fetch` with a `{ ok, status, text }` response (see `src/core/api/__tests__/httpClient.test.ts`).
- Stores: call actions through `useStore.getState()`; reset state in `beforeEach`.
- Timers: `jest.useFakeTimers()` + `act(() => jest.advanceTimersByTime(ms))`.
- Native modules: add mocks to `jest.setup.ts`, not per test.

Bug fix flow: write a failing test that reproduces the bug, fix, confirm it passes.

Finish with `yarn test` — all green and no console errors or act() warnings.
