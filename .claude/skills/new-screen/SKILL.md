---
name: new-screen
description: Add a screen to an existing feature module and wire it into navigation (route, params, deep link, header). Use when the user asks for a new page/screen/route inside an existing feature.
---

# New screen

1. Pick the module. Create `screens/<Name>Screen.tsx` and `hooks/use<Name>.ts`.
2. Route: add to `Routes` and the param list in `src/navigation/types.ts`. Params = ids/primitives only.
3. Register in `RootNavigator.tsx` (stack, inside the authenticated branch unless it's pre-login) or `MainTabs.tsx` (tab + icon in `ICONS`). Set the header title via `options`, translated.
4. Deep link (if asked): add a path in `src/navigation/linking.ts`; parse numeric params.
5. Screen props: `RootStackScreenProps<'Name'>`; read `route.params` and pass to the hook.
6. Screen body: `AppScreen` with the right `edges` (`['bottom']` under a native header, `[]` inside tabs), `ApiRequestBoundary` + skeleton for API data, `EmptyState` for empty lists.
7. Navigate to it from a hook: `navigation.navigate(Routes.Name, { id })`.
8. Strings in all locales. `yarn validate`.
