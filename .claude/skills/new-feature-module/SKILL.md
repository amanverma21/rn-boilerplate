---
name: new-feature-module
description: Create a complete feature module (screen, hook, service, model, analytics, skeleton, route, translations, tests) following project conventions. Use when the user asks to add a feature, a new flow, or "a module for X".
---

# New feature module

1. Read `.claude/rules/modules.md`, `data-fetching.md`, `navigation.md`, `i18n.md`, `analytics.md`.
2. Scaffold: `yarn module <feature-name>` (creates `src/modules/<camelName>/` with screen, hook, service, model, analytics).
3. **Model** — write the API contract in `models/<feature>.interface.ts`. If the contract is unknown, ask; don't invent fields.
4. **Service** — one `<verb><Noun>Async` per endpoint using `http`; pass `signal` for reads.
5. **Query keys** — add a `<feature>` factory to `queryKeys` in `src/core/query/queryClient.ts`; use it in the hook (replace the scaffold's inline key).
6. **Analytics** — add names to `EVENTS` in `src/core/analytics/events.ts`; replace the scaffold's inline string with them.
7. **Hook** — queries/mutations, local state, handlers, navigation, analytics. Flat return.
8. **Skeleton** — `components/<feature>Skeleton/<Feature>Skeleton.tsx` mirroring the real layout with `Skeleton`.
9. **Screen** — `AppScreen` + `ApiRequestBoundary` + primitives. JSX only. Split anything over ~40 lines into `components/`.
10. **Strings** — add keys under a `<feature>` group in `en.ts` and every other locale.
11. **Route** — `Routes`, param list, navigator registration, optional deep link.
12. **Tests** — utils and any non-trivial hook logic; service parsing if it transforms data.
13. `yarn validate`. Then describe what to try in the app (and where it's reachable).
