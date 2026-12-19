---
name: add-translation
description: Add or change user-facing strings or add a new language, keeping every locale in sync and keys typed. Use when adding copy, fixing text, or "support <language>".
---

# Translations

Adding strings:

1. Add the key to `src/core/i18n/locales/en.ts` under the feature group (camelCase keys).
2. Add the same key to every other locale file. If you can't translate reliably, use the English text and tell the user which keys need translation.
3. Use `t('group.key', { var })` with `{{var}}` placeholders. No string concatenation.
4. `yarn typecheck` catches missing keys in other locales (they are typed as `Translations`).

Adding a language:

1. Create `locales/<code>.ts` typed as `Translations` (copy `en.ts`).
2. Add it to `Language`, `SUPPORTED_LANGUAGES` and `loaders` in `i18n.ts`; update `getDeviceLanguage`.
3. RTL languages need `I18nManager.forceRTL` and an app restart; flag that to the user.
