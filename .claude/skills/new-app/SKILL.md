---
name: new-app
description: Create a new Android app in this monorepo. Use when the user wants to start, scaffold, bootstrap or add a new app (Expo/React Native by default, or another stack such as native Kotlin).
---

# Create a new app

## 1. Gather the basics (infer from the request; only ask if truly unclear)

- **Folder name**: kebab-case, short (`expense-tracker`). Must not already exist in `apps/`.
- **Display name**: shown under the launcher icon (`Expense Tracker`).
- **Android package id**: defaults to `<androidPackagePrefix>.<name-without-dashes>` from
  `apptools.config.json`. It is permanent once published — confirm it if the user cares.
- **Stack**: Expo (default). Only use something else if the user asks for it.

## 2a. Expo app (default)

```bash
pnpm new-app <name> --display-name "<Display Name>" [--package com.example.foo]
pnpm install
```

Then build the actual app:

1. Replace the placeholder screens in `apps/<name>/src/app/` (`index.tsx`, `about.tsx`) and update the
   `Stack` in `_layout.tsx`. Use tabs (`expo-router` `Tabs` or `NativeTabs`) if the app needs them —
   check the SDK 58 Expo Router docs first.
2. Use `@apptools/ui` (`Screen`, `Text`, `Button`, `Card`, `useTheme`, `Spacing`, `Radius`) for UI.
3. Add libraries with `cd apps/<name> && npx expo install <pkg>` then `pnpm install` at root.
   Prefer Expo modules (expo-sqlite, expo-secure-store, expo-notifications, expo-camera, …).
4. Permissions / native config go in `app.json` (`android.permissions`, config plugins) — never in `android/`.
5. Replace icons in `assets/images/` if the user provided artwork (icon 1024×1024, adaptive foreground/
   background 1024×1024, monochrome for themed icons, splash-icon).

## 2b. Other stacks (e.g. native Kotlin + Jetpack Compose)

1. Create `apps/<name>/` with the stack's official project layout (for Kotlin: Gradle Kotlin DSL,
   `settings.gradle.kts`, `app/`, version catalog `gradle/libs.versions.toml`, Gradle wrapper).
   Look up current AGP / Kotlin / Compose BOM versions (Context7 or official release notes) — do not guess.
2. Add `apps/<name>/package.json` so turbo/pnpm see it, with scripts that wrap the native tooling:
   ```json
   { "name": "<name>", "private": true,
     "scripts": { "lint": "./gradlew lint", "typecheck": "./gradlew compileDebugKotlin", "build": "./gradlew assembleDebug" } }
   ```
3. Add an `apps/<name>/.gitignore` for `build/`, `.gradle/`, `local.properties`. Note the root
   `.gitignore` ignores `apps/*/android/` — native apps must not put their project in a folder named `android`.
4. Tell the user native builds need the Android SDK (not available in cloud sessions).

## 3. Verify

```bash
pnpm check
pnpm --filter <name> export:android
```

Optionally preview with `pnpm --filter <name> web` and screenshot via Playwright.

## 4. Wrap up

Update the app's `README.md` with what it does. Commit `apps/<name>` and `pnpm-lock.yaml` together.
