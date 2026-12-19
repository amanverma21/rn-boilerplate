# Agent & contributor guide

Read before changing code. `README.md` covers setup.

## Verify before you push

```bash
yarn validate   # typecheck, lint (0 warnings), format check, tests
```

Native folders are generated (CNG). Change native config through `app.config.ts` and config plugins, never by hand-editing `ios/` or `android/`.

## Architecture rules

- New features: `yarn module <name>`, then add the route to `src/navigation/types.ts` and register the screen.
- `core/` never imports from `modules/`. Modules never import from each other's internals except through clearly shared services (prefer moving shared code into `core/` or `components/`).
- Screens: JSX only. Logic in hooks; hooks return a flat object.
- Services: typed async functions, names end in `Async`, use `http` from `@/core/api`, no React. Never call `fetch` directly.
- Data: `useQuery` / `useMutation` in hooks. Keys from `queryKeys`. Pass `signal` for cancellation. Mutations never auto-retry.
- State: Zustand for global client state (`src/stores`, or `modules/<m>/stores`). Persist only what must survive restarts, via `zustandStorage`. Never persist secrets outside `secureStorage`.
- Analytics: event names in `core/analytics/events.ts`; a `<Feature>Analytics` class per module; call it from hooks only. Never import vendor SDKs in features.
- Errors: show `ApiRequestBoundary` / `ApiRequestFailure`; messages via `getErrorMessage`. Never show raw errors to users.

## UI rules

- Primitives only: `AppView`, `AppText`, `AppPressable`, `AppButton`, `AppTextInput`, `AppScreen`, `Skeleton`; `Image` from `expo-image`.
- Styles: `makeStyles(theme => StyleSheet.create(...))` at the bottom of the component file. Colors from `theme.colors`, spacing/radius/type from tokens. No raw hex, no magic numbers except intrinsic sizes.
- Strings: `t('key')`; add every new key to all locales in `src/core/i18n/locales`.
- Loading: content-shaped skeleton for first load; keep showing data during refetch.
- Accessibility: every pressable has a role and label; inputs have labels; touch targets ≥ 44pt.
- Split components over ~40 lines; give stateful components their own hook.

## Naming

- Components `PascalCase.tsx`; hooks `useThing.ts`; utilities `camelCase.ts`.
- Interfaces `I`-prefixed; prefer `interface` for shapes, `type` for unions.
- `switch` over `if/else` chains for 3+ variants.

## Git

- Branch from `main`; open a PR; CI must pass. Direct pushes to `main` are blocked by the pre-push hook.
- Conventional commits: `feat:`, `fix:`, `chore:`, `refactor:`, `test:`, `docs:`.
