---
name: performance-audit
description: Find and fix performance problems — slow startup, janky lists, excess re-renders, heavy screens, large bundles. Use when the app feels slow or the user asks to optimise.
---

# Performance audit

Measure first; fix the biggest real cost; measure again.

1. Reproduce on a release-like build (`yarn ios:prod` / `yarn android:prod`), ideally a low-end Android device.
2. Startup: time to first screen. Check `bootstrap()` (awaits only what's needed), eager imports in `App.tsx`, large JSON/assets in the startup path.
3. Re-renders: React DevTools profiler → highlight updates. Usual causes: whole-store Zustand selectors, unstable props to memo rows, context values recreated each render, queries without `select`.
4. Lists: `FlatList` props (`keyExtractor`, `getItemLayout` for fixed rows, `windowSize`, `removeClippedSubviews` on Android) or switch to FlashList for long lists.
5. Animations: must be Reanimated on the UI thread; no `setState` per frame.
6. Images: oversized images, missing caching, non-WebP.
7. Bundle: `npx expo export` then inspect the bundle (e.g. `source-map-explorer`); lazy-load rarely used heavy screens.
8. Report each fix with before/after numbers.
