---
paths:
  - '**/*.tsx'
  - '**/hooks/**'
---

# Performance

- Lists: `FlatList`/`FlashList`, stable `keyExtractor`, memoised row component, `useCallback` handlers. No `.map` over long arrays inside `ScrollView`.
- Zustand: narrow selectors. Query: `select` to derive small slices.
- No new objects/arrays/functions as props to memoised children on every render.
- Animations run on the UI thread with Reanimated; never animate with `setState`.
- Images: `AppImage` (disk cache), sized close to display size, WebP where possible.
- Heavy work off the render path: `InteractionManager.runAfterInteractions` or defer until needed.
- Keep `bootstrap()` tiny; it holds the splash screen.
- Measure before optimising (React DevTools profiler, Perf Monitor). Don't add `memo` everywhere by default.
