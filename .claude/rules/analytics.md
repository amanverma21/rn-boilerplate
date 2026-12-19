---
paths:
  - '**/analytics/**'
  - '**/hooks/**'
  - 'src/core/analytics/**'
---

# Analytics

1. Add event names to `EVENTS` in `src/core/analytics/events.ts` (`feature: { SCREAMING_NAME: 'feature_snake_name' }`).
2. Add a method to the module's `<Feature>Analytics` class calling `analytics.track(EVENTS…, props)`.
3. Call the method from the feature hook. Never from components, never `analytics.track` directly in features, never a vendor SDK.

- Properties are flat primitives. No PII (names, emails, phone numbers, addresses) in event props.
- Vendors (Firebase, Mixpanel, Amplitude…) are added as `IAnalyticsProvider`s registered in `src/app/bootstrap.ts`.
- Screen views are automatic; don't add manual screen events.
