# Security (always loaded)

- Tokens and secrets live only in `secureStorage` (Keychain/Keystore). Never MMKV, never AsyncStorage, never logs.
- `EXPO_PUBLIC_*` values are bundled into the app and are public. Never put secrets in them or in `app.config.ts`.
- Never commit `.env*` (except `.env.example`), keystores, `google-services.json`, `GoogleService-Info.plist` or service-account JSON.
- Log no PII or tokens; `logger` sinks may ship to crash reporting.
- Validate untrusted input (deep link params, push payloads) before use; parse with zod at the boundary.
- HTTPS only. No `NSAllowsArbitraryLoads`, no cleartext traffic.
- WebViews: allowlist origins, no `javascriptEnabled` on untrusted content, no `originWhitelist={['*']}`.
- On logout, clear tokens, query cache, user-scoped stores and analytics identity.
