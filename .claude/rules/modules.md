---
paths:
  - 'src/modules/**'
---

# Feature modules

Scaffold with `yarn module <name>`, then add the route (see navigation rule).

```
src/modules/<feature>/
├── screens/      <Name>Screen.tsx — JSX only; destructures one hook
├── components/   <name>/<Name>.tsx (+ use<Name>.ts when stateful), skeleton component per screen
├── hooks/        use<Feature>.ts — state, queries, mutations, analytics, navigation
├── services/     <feature>.service.ts — `<verb><Noun>Async` functions calling `http`
├── models/       <feature>.interface.ts — `I`-prefixed interfaces, `E`-prefixed enums
├── analytics/    <Feature>Analytics.ts — class with one method per event
├── stores/       optional zustand store for feature-wide client state
└── utils/        pure functions + __tests__
```

- Screens contain no `useState`, `useEffect`, `useQuery` or handlers with logic. If a screen needs one, it belongs in the hook.
- Hooks return a flat object (`{ items, isPending, onRefresh }`), never `{ state, actions }`.
- Components over ~40 lines get split; components with state get their own hook.
- Every API-driven screen has a content-shaped skeleton component and uses `ApiRequestBoundary`.
- Every module ships an analytics class; it is called from hooks only.
