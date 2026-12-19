# React Native Boilerplate

Production-ready starting point for a React Native app. Expo SDK 54 (dev client, CNG), React Native 0.81 (New Architecture), React 19, strict TypeScript.

Login → tabs (Home, Settings) → detail screen, wired end to end against a public demo API, so `yarn ios` shows a working app on first run. Ships with 25 UI components, toasts and dialogs, 10 hooks, 42 tests, and a full Claude Code setup (rules, skills, agents, hooks).

## Stack

| Concern      | Choice                                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Framework    | Expo SDK 54 + dev client, Continuous Native Generation (no committed `ios/` `android/`)                                |
| Navigation   | React Navigation 7 (native stack + bottom tabs), typed routes, deep links                                              |
| Server state | TanStack Query 5 (retries, focus/online refetch, cancellation)                                                         |
| Client state | Zustand 5, persisted to MMKV                                                                                           |
| Secrets      | `expo-secure-store` (Keychain / Keystore) for tokens                                                                   |
| HTTP         | Small typed `fetch` client: timeouts, backoff retry for idempotent calls, single-flight token refresh, envelope unwrap |
| Validation   | Zod                                                                                                                    |
| Styling      | Theme tokens (light/dark), `makeStyles`, `normalize()` scaling                                                         |
| i18n         | Typed keys (`t('auth.title')` typo = compile error), English + Hindi                                                   |
| Analytics    | Vendor-agnostic facade; plug in Firebase / Mixpanel / PostHog as providers                                             |
| Quality      | ESLint 9 flat config, Prettier, Jest + Testing Library, Husky + lint-staged, GitHub Actions CI                         |
| Builds       | EAS: `development` / `preview` / `production` profiles, separate app ids per env, OTA via `expo-updates`               |

## Getting started

Requires Node 22.17+ (`nvm use`), Yarn 1, Xcode and/or Android Studio.

```bash
yarn install
cp .env.example .env.local   # optional: point at your API
yarn ios                     # or: yarn android
```

Any email + 6-character password signs in while the app points at the demo API (mock auth).

## Scripts

| Script                                | What it does                                         |
| ------------------------------------- | ---------------------------------------------------- |
| `yarn start`                          | Metro for the dev client                             |
| `yarn ios` / `yarn android`           | Build and run the development variant                |
| `yarn ios:prod` / `yarn android:prod` | Run the production variant locally                   |
| `yarn validate`                       | typecheck + lint + format check + tests (same as CI) |
| `yarn module <name>`                  | Scaffold a feature module                            |
| `yarn deps:check`                     | Verify native deps match the Expo SDK                |
| `yarn build:*`                        | EAS builds per profile                               |
| `yarn update:*`                       | EAS OTA updates per channel                          |

## Project structure

```
src/
├── app/            App root, providers, one-time bootstrap
├── config/         Typed runtime env (APP_ENV, API URL)
├── core/           Framework code with no feature knowledge
│   ├── api/        http client, ApiError
│   ├── query/      QueryClient + query key factory
│   ├── storage/    MMKV, SecureStore, zustand adapter
│   ├── analytics/  Facade + event name registry
│   ├── i18n/       translate(), locales
│   └── logger/
├── theme/          Colors, tokens, ThemeProvider, normalize
├── components/
│   ├── ui/         25 primitives (see below)
│   ├── common/     ErrorBoundary, ApiRequestBoundary, ApiRequestFailure, OfflineBanner
│   └── feedback/   toast + dialog (imperative, store-driven)
├── navigation/     Navigators, typed route params, linking
├── stores/         Global zustand stores (auth, preferences)
├── hooks/          useTranslation, useDebounce, useAppState, useBackHandler, useBoolean,
│                   useInterval, useKeyboard, usePrevious, useRefreshOnFocus, useNetworkStatus
├── utils/          format (currency, dates, relative time, masking), async helpers
├── test/           renderWithProviders + test QueryClient
└── modules/        Features. One folder per feature:
    └── <feature>/
        ├── screens/     Thin, JSX only
        ├── components/  <name>/<Name>.tsx, styles at the bottom
        ├── hooks/       All state, effects, queries, analytics calls
        ├── services/    API calls (`*Async`), no React
        ├── models/      Interfaces (I-prefixed)
        ├── analytics/   <Feature>Analytics class
        └── utils/       Pure helpers + tests
```

## Components

All from `@/components/ui`, themed (light/dark), accessible, and shown in the in-app **Component gallery** (Settings → Component gallery, non-production builds).

| Group    | Components                                                                                                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------------- |
| Layout   | `AppView`, `AppScreen`, `AppHeader`, `AppCard`, `AppDivider`, `AppSpacer`                                                   |
| Text     | `AppText` (display, h1–h3, body, caption, label)                                                                            |
| Actions  | `AppButton` (primary, secondary, ghost, danger, loading), `AppPressable`, `AppChip`                                         |
| Inputs   | `AppTextInput`, `AppSearchBar` (debounced), `AppOtpInput` (SMS autofill), `AppCheckbox`, `AppSwitch`, `AppSegmentedControl` |
| Display  | `AppImage` (cached, fallback), `AppIcon`, `AppAvatar` (photo or initials), `AppBadge`, `AppListItem`                        |
| Overlays | `AppBottomSheet`, `LoadingOverlay`, `toast.success/error/info()`, `await dialog.confirm()`                                  |
| States   | `Skeleton`, `AppLoader`, `EmptyState`, `ApiRequestBoundary`, `ApiRequestFailure`, `OfflineBanner`, `ErrorBoundary`          |

## Claude Code setup (`.claude/`)

| Path            | What it does                                                                                                                                                                                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rules/`        | 14 conventions files (architecture, modules, components, styling, data fetching, state, navigation, i18n, analytics, testing, accessibility, performance, security, native). Each loads automatically for the files it covers.                                  |
| `skills/`       | `setup-new-app`, `new-feature-module`, `new-screen`, `new-component`, `api-integration`, `add-translation`, `write-tests`, `review-pr`, `pr-conventions`, `release`, `add-dependency`, `debug-app`, `upgrade-expo-sdk`, `implement-design`, `performance-audit` |
| `agents/`       | `code-reviewer` (read-only review against the rules), `test-writer`                                                                                                                                                                                             |
| `hooks/`        | Blocks edits to generated/sensitive paths (`ios/`, `android/`, `.env*`, `yarn.lock`); formats and lint-fixes every file Claude edits                                                                                                                            |
| `settings.json` | Allows the validate/test/lint commands; denies reading secrets, force-push, store submission and production OTA                                                                                                                                                 |

Personal overrides go in `.claude/settings.local.json` (git-ignored).

## Conventions

See [AGENTS.md](AGENTS.md) and [.claude/rules](.claude/rules). The short version:

- Screens render; hooks think; services fetch. Hooks return flat objects.
- Use `App*` primitives, never raw `Text` / `TouchableOpacity` / RN `Image` (lint-enforced).
- No hardcoded colors, sizes or strings: theme tokens and `t()`.
- Server data via TanStack Query; global client state via Zustand; tokens only in SecureStore.
- Every API-driven screen: content-shaped skeleton + `ApiRequestBoundary` with retry.
- Never auto-retry writes.

## Environments

`APP_ENV` (`development` | `preview` | `production`) is set by the yarn scripts and `eas.json`. It drives the app name, bundle id / package suffix, URL scheme, and API base URL. API URLs come from `EXPO_PUBLIC_API_URL_*` (see `.env.example`); in EAS, set them as environment variables per environment.

## Make it yours

With Claude Code, ask it to run the `setup-new-app` skill. By hand:

1. In `app.config.ts`, set `BASE` (name, slug, scheme, bundle id, EAS owner + project id).
2. Replace `assets/images/*` (icon 1024², adaptive icon, splash).
3. Set brand colors in `src/theme/colors.ts`, and fonts in `src/theme/tokens.ts`.
4. Run `eas init`, then add API URLs as EAS environment variables.
5. Register analytics / crash reporting providers in `src/app/bootstrap.ts`.
6. Delete the demo `home` module and mock auth once your API is live.

## License

MIT
