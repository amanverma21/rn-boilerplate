---
name: add-dependency
description: Add, upgrade or remove an npm package safely in this Expo app (native vs JS, SDK compatibility, exact pinning, config plugins, mocks). Use when the user asks to install or add a library.
---

# Adding a dependency

1. Justify it: can the platform, Expo SDK, or existing code do this? Prefer maintained, typed, small packages with New Architecture support.
2. Native or JS?
   - Native (has ios/android code or a config plugin) → `npx expo install <pkg>`; then pin the exact version in `package.json`.
   - Pure JS → `yarn add <pkg>@<exact>`.
   - Dev tool → `yarn add -D <pkg>@<exact>`.
3. Config plugin needed? Add it to `plugins` in `app.config.ts` with options.
4. Tests: if it touches native code, add a mock to `jest.setup.ts`.
5. Wrap it: expose it through a small module in `src/core/` or a component in `src/components/` so features don't import the vendor directly (easy to swap later).
6. `yarn deps:check && yarn validate`.
7. Native packages need a new dev client build — tell the user to run `yarn ios` / `yarn android` (or `yarn build:dev`); OTA can't deliver them.
