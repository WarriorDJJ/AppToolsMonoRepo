---
name: edit-app
description: Work on an existing app in apps/ — add features or screens, fix bugs, change UI, add dependencies or permissions. Use whenever the user refers to one of the apps by name or asks to change app behaviour.
---

# Edit an existing app

## Orient

1. `pnpm apps` — list apps; match the user's wording to a folder (fuzzy: "the budget app" → `apps/budget-tracker`).
2. Read `apps/<app>/README.md`, `app.json`, `package.json`, and skim `src/app/` (routes) before editing.
3. Note the `expo` major version in `package.json` and use the matching docs:
   `https://docs.expo.dev/versions/v<major>.0.0/` (and `https://docs.expo.dev/llms.txt`).

## Conventions

- Screens: `src/app/**` (Expo Router file-based routing; `_layout.tsx` defines navigators,
  `[id].tsx` dynamic segments, `(group)/` route groups). Keep logic out of route files when it grows:
  `src/components`, `src/hooks`, `src/lib`, `src/store`.
- Imports: `@/…` for app-local code, `@apptools/ui` for shared UI.
- Styling: `StyleSheet` + theme tokens from `@apptools/ui`; support light and dark mode.
- Data: `expo-sqlite` (structured local data), `expo-secure-store` (secrets/tokens),
  `@react-native-async-storage/async-storage` (small prefs). Use `fetch` for HTTP.
- Dependencies: `cd apps/<app> && npx expo install <pkg>`, then `pnpm install` at root. Never bump
  `expo`/`react`/`react-native` in one app only.
- Native config: `app.json` only (`android.permissions`, plugins). Libraries with native code need a
  development build (`pnpm --filter <app> build:dev`) — they won't run in Expo Go.
- If a component is useful to other apps, move it to `packages/ui` (see `shared-package` skill).

## Versioning

User-visible change destined for release → bump `expo.version` (semver) in `app.json`.
`android.versionCode` is auto-incremented by EAS production builds (`autoIncrement`) — leave it alone
unless building locally.

## Verify before finishing

```bash
pnpm --filter <app> lint
pnpm --filter <app> typecheck
pnpm --filter <app> export:android
```

For UI changes, if feasible run `pnpm --filter <app> web` and screenshot the screen with Playwright
(Chromium is preinstalled in cloud sessions) to sanity-check layout. Say clearly what was and wasn't
verified on a real Android device.
