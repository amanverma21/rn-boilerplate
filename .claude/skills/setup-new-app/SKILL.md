---
name: setup-new-app
description: Turn this boilerplate into a new, named app — app name, bundle id, scheme, EAS project, brand colors, icons, API URLs, and removing demo code. Use when the user says "start a new app from this", "rename the app", "set up the project", or "make it ours".
---

# Set up a new app from the boilerplate

Ask the user for anything below they haven't given (one batch of questions): app name, bundle id / package (reverse-DNS), URL scheme, EAS account, brand primary color, API base URLs per environment, languages.

1. **Identity** — edit `BASE` in `app.config.ts` (`name`, `slug`, `scheme`, `bundleId`, `owner`). Update `name` in `package.json`.
2. **EAS** — have the user run `npx eas-cli login` and `npx eas-cli init` (interactive; don't run it for them). Put the returned project id in `BASE.easProjectId`.
3. **API** — set `EXPO_PUBLIC_API_URL_*` in `.env.example` (placeholders) and tell the user to create `.env.local` and the matching EAS environment variables. Once a real URL is set, `env.useMockAuth` turns off automatically.
4. **Brand** — set `primary`/`primaryPressed`/`onPrimary` in both `lightColors` and `darkColors` (`src/theme/colors.ts`). Check contrast ≥ 4.5:1 for text on primary.
5. **Fonts (optional)** — add font files under `assets/fonts`, load them with the `expo-font` config plugin in `app.config.ts`, set `fonts.family` in `src/theme/tokens.ts`, and apply `fontFamily` in `typography`.
6. **Assets** — replace `assets/images/icon.png` (1024², no transparency for iOS), `adaptive-icon.png` (foreground, safe zone), `splash-icon.png`.
7. **Languages** — edit `SUPPORTED_LANGUAGES` and locale files in `src/core/i18n`; update `getDeviceLanguage`.
8. **Auth** — point `auth.service.ts` at the real endpoints; adjust `ILoginResponse` to the backend contract; delete `mockLogin` when the API is ready.
9. **Demo code** — delete `src/modules/home` (or adapt it), its routes in `navigation/types.ts`, `RootNavigator.tsx`, `MainTabs.tsx`, `linking.ts`, its query keys and `EVENTS.home`.
10. **Docs** — update README title and description; LICENSE holder.
11. Run `yarn validate`, then `yarn prebuild && yarn ios` (or `android`) to confirm the app launches with the new identity.
