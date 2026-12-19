# Agent & contributor guide

Read before changing code. `README.md` covers setup.

The full conventions live in [`.claude/rules/`](.claude/rules) — one file per topic. Claude Code loads them automatically for matching files; other agents and humans should read the ones relevant to the change:

| Changing…                     | Read                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------ |
| anything                      | `architecture.md`, `security.md`                                               |
| a feature module              | `modules.md`, `data-fetching.md`, `state.md`, `analytics.md`                   |
| UI (`*.tsx`)                  | `components.md`, `styling.md`, `accessibility.md`, `i18n.md`, `performance.md` |
| navigation / screens          | `navigation.md`                                                                |
| tests                         | `testing.md`                                                                   |
| `app.config.ts`, deps, native | `native.md`                                                                    |

Step-by-step playbooks for common tasks are in [`.claude/skills/`](.claude/skills) (new module, new screen, new component, API integration, translations, tests, review, release, dependencies, debugging, SDK upgrades, design implementation, performance).

## Non-negotiables

- `yarn validate` passes before every push (typecheck, lint with 0 warnings, format, tests).
- Screens render; hooks hold logic; services call `http`. Hooks return flat objects.
- Shared primitives only (`@/components/ui`); theme tokens only; every string through `t()` in every locale.
- Server state in TanStack Query, client state in Zustand, secrets only in SecureStore.
- Every API-driven screen: content-shaped skeleton + `ApiRequestBoundary` with retry. Writes are never auto-retried.
- Native folders are generated (CNG): change `app.config.ts` / config plugins, never `ios/` or `android/`.
- New shared components get a test and a Component Gallery entry.

## Git

- Branch from `main` (`feat/…`, `fix/…`); open a PR; CI must pass. Direct pushes to `main` are blocked by the pre-push hook.
- Conventional commits: `type(scope): summary`. See `.claude/skills/pr-conventions`.
