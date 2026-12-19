# React Native Boilerplate

Production-ready starting point for a React Native app. Expo SDK 54 (dev client, CNG), React Native 0.81 (New Architecture), React 19, strict TypeScript.

Login → tabs (Home, Settings) → detail screen, wired end to end against a public demo API, so `yarn ios` shows a working app on first run.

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

Requires Node 20.19.4+ (`nvm use`), Yarn 1, Xcode and/or Android Studio.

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
│   ├── ui/         Primitives: AppView, AppText, AppPressable, AppButton, AppTextInput, AppScreen, Skeleton
│   └── common/     ErrorBoundary, ApiRequestBoundary, ApiRequestFailure, OfflineBanner
├── navigation/     Navigators, typed route params, linking
├── stores/         Global zustand stores (auth, preferences)
├── hooks/          Shared hooks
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

## Conventions

See [AGENTS.md](AGENTS.md). The short version:

- Screens render; hooks think; services fetch. Hooks return flat objects.
- Use `App*` primitives, never raw `Text` / `TouchableOpacity` / RN `Image` (lint-enforced).
- No hardcoded colors, sizes or strings: theme tokens and `t()`.
- Server data via TanStack Query; global client state via Zustand; tokens only in SecureStore.
- Every API-driven screen: content-shaped skeleton + `ApiRequestBoundary` with retry.
- Never auto-retry writes.

## Environments

`APP_ENV` (`development` | `preview` | `production`) is set by the yarn scripts and `eas.json`. It drives the app name, bundle id / package suffix, URL scheme, and API base URL. API URLs come from `EXPO_PUBLIC_API_URL_*` (see `.env.example`); in EAS, set them as environment variables per environment.

## Make it yours

1. In `app.config.ts`, set `BASE` (name, slug, scheme, bundle id, EAS owner + project id).
2. Replace `assets/images/*` (icon 1024², adaptive icon, splash).
3. Set brand colors in `src/theme/colors.ts`, and fonts in `src/theme/tokens.ts`.
4. Run `eas init`, then add API URLs as EAS environment variables.
5. Register analytics / crash reporting providers in `src/app/bootstrap.ts`.
6. Delete the demo `home` module and mock auth once your API is live.

## License

MIT
