---
paths:
  - 'src/navigation/**'
  - '**/screens/**'
---

# Navigation

Adding a screen:

1. Add the name to `Routes` and its params to the right param list in `src/navigation/types.ts`.
2. Register it in `RootNavigator.tsx` (stack) or `MainTabs.tsx` (tab). Authenticated screens go in the authenticated branch.
3. Add a path in `linking.ts` if it should be deep-linkable; parse numeric params.
4. Type screen props with `RootStackScreenProps<'Name'>` / `MainTabScreenProps<'Name'>`.

- Navigate with `navigation.navigate(Routes.X, params)` from hooks. `useNavigation()` is globally typed.
- Params carry ids, not objects; fetch data on the target screen (cache makes it instant).
- Outside React (notifications), use `navigationRef` and check `navigationRef.isReady()`.
- Never navigate to Login on logout; flipping auth state swaps the navigator.
- Screen views are tracked automatically by `NavigationRoot`.
