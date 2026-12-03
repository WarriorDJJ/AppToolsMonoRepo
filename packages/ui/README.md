# @apptools/ui

Shared React Native building blocks used by every app in `apps/`.

- `theme.ts` — colors (light/dark), spacing, radius tokens
- `useTheme()` — current color palette based on the system scheme
- `<Screen>`, `<Text>`, `<Button>`, `<Card>` — themed primitives

Rules: no app-specific logic here; only depend on `react` / `react-native`
(peer deps). If a component needs an Expo module, add it as a peer dependency
and make sure every consuming app installs it with `npx expo install`.
