---
name: debug-app
description: Diagnose and fix runtime, build and Metro problems in this Expo / React Native app (red screens, crashes, blank screens, pod/gradle failures, stale cache, network errors). Use when the app won't start, crashes, or behaves wrongly.
---

# Debugging

Get the exact error text first (red screen, Metro terminal, Xcode/Logcat). Then:

| Symptom                                                  | Try                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| "Unable to resolve module" / stale code                  | `yarn start:clear`; check the import path and `@/` alias                                               |
| Native module is null / "not found in the native binary" | Package needs a rebuild: `yarn ios` / `yarn android` (dev client)                                      |
| Pods / Gradle errors after dependency change             | `yarn prebuild` (regenerates native dirs) then rebuild                                                 |
| Version mismatch warnings                                | `yarn deps:check`; fix with `npx expo install --fix`                                                   |
| Blank screen after splash                                | Check `bootstrap()` errors in logs; `ErrorBoundary` output; navigation `onReady`                       |
| Network request failed                                   | `env.apiUrl` (Settings shows env), device ↔ localhost (use LAN IP), HTTPS                             |
| 401 loops                                                | `refreshSessionAsync` and `configureHttpClient` wiring in `bootstrap.ts`                               |
| Reanimated / worklets errors                             | Babel cache: `yarn start:clear`; versions must match `expo install --check`                            |
| Works in dev, not in release                             | `APP_ENV=production` build locally: `yarn ios:prod` / `yarn android:prod`; console is stripped in prod |

Tools: React Native DevTools (press `j` in Metro), `logger` output, TanStack Query state via DevTools plugin if added.

Fix the root cause, add a regression test where possible, `yarn validate`.
