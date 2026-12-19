---
name: upgrade-expo-sdk
description: Upgrade the Expo SDK / React Native version and all aligned packages, handling breaking changes. Use when asked to upgrade Expo, React Native or React.
---

# Upgrading the Expo SDK

1. Read the Expo changelog / upgrade guide for every SDK between current and target; list breaking changes that touch this repo (grep for affected APIs).
2. Branch: `build/expo-sdk-<n>`.
3. `yarn add expo@<target>` then `npx expo install --fix` to align every SDK package. Re-pin exact versions in `package.json`.
4. Update `jest-expo`, `eslint-config-expo`, `@types/react` and other tooling to matching versions; check `.nvmrc` / `engines` / `eas.json` node against the SDK's requirement.
5. Apply code changes for breaking APIs. `yarn validate`.
6. `yarn prebuild` and build both platforms locally; smoke-test login, navigation, theme, a query, a mutation, a bottom sheet, deep link.
7. This is a native change: it needs new binaries, not an OTA.
