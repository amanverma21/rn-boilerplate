---
name: release
description: Version bumps, EAS builds, store submissions and OTA updates for development, preview and production. Use when the user asks to build, release, ship, publish an update, or bump the version.
---

# Release

Profiles (`eas.json`): `development` (dev client), `preview` (internal QA, APK on Android), `production` (store). `APP_ENV` follows the profile.

Decide: **OTA or binary?**

- JS/asset-only change → OTA (`yarn update:preview` / `yarn update:prod`). Reaches only binaries with the same fingerprint `runtimeVersion`.
- Any native change (new native package, config plugin, `app.config.ts` native fields, SDK upgrade) → new binary build.

Binary:

1. Bump `version` in `app.config.ts` for a user-visible release (build numbers auto-increment remotely).
2. `yarn validate`.
3. `yarn build:preview` → QA → `yarn build:prod`.
4. Submission (`eas submit`) and production OTA are denied for the agent in `.claude/settings.json`; give the user the exact command to run.

Never ship a build made from uncommitted changes. Write release notes from the commits since the last tag (`git log <last-tag>..HEAD --oneline`).
