---
name: android-release
description: Build, sign, version and publish an app — APKs for testing, AABs for Google Play, EAS Submit, and over-the-air updates. Use when the user asks to build, release, ship, publish, install on a phone, or push an update.
---

# Build & release an Android app

All Expo apps use **EAS** (cloud builds — no local Android SDK needed). Profiles live in `apps/<app>/eas.json`.
Run EAS as `npx eas-cli@latest <cmd>` from inside `apps/<app>` (the `build:*` package scripts call a
bare `eas`, which needs `eas-cli` installed globally). Check current docs first:
https://docs.expo.dev/eas/ and https://docs.expo.dev/build/introduction/

## One-time per app

1. `npx eas-cli@latest login` (the user's Expo account). Non-interactive/CI use needs an `EXPO_TOKEN` —
   the user supplies it as a secret; never paste it in chat or commit it.
2. `npx eas-cli@latest init` — links the app to an EAS project (writes `extra.eas.projectId` to app.json; commit it).
3. Signing: let EAS generate and store the upload keystore on first build (recommended). Never commit keystores.

## Profiles (eas.json)

| Profile       | Output | Use                                                            |
|---------------|--------|----------------------------------------------------------------|
| `development` | APK    | Dev client for native modules; `pnpm --filter <app> build:dev` |
| `preview`     | APK    | Install directly on phones / share with testers                |
| `production`  | AAB    | Google Play upload; versionCode auto-increments                |

## Release checklist

1. `pnpm check` and `pnpm --filter <app> export:android` pass.
2. Bump `expo.version` in `app.json` for user-visible releases.
3. `cd apps/<app> && npx eas-cli@latest build --platform android --profile production`
4. Submit: `npx eas-cli@latest submit --platform android --profile production`
   - Requires a Google Play service-account key configured in EAS (`eas credentials`), never in the repo.
     The very first upload of a new app must be done manually in Play Console.
   - Default track in eas.json is `internal` as `draft`; promote in Play Console.
5. Tag the release: `git tag <app>@<version>`.

## Over-the-air updates (JS-only changes)

Requires `expo-updates` (`npx expo install expo-updates` + `npx eas-cli@latest update:configure`).
Then `npx eas-cli@latest update --channel production --message "..."`. Native changes (new native
modules, permissions, SDK upgrade) always need a new build.

## Local builds (user's machine only)

`pnpm --filter <app> prebuild` generates `android/`, then `pnpm --filter <app> run:android` or
`cd android && ./gradlew assembleRelease`. Needs Android SDK + JDK 17+. Not possible in cloud sessions.

## Native (non-Expo) apps

Use Gradle directly: `./gradlew bundleRelease` with signing config read from environment variables /
`~/.gradle/gradle.properties`, never hard-coded.
