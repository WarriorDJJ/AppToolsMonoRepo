---
name: upgrade-expo-sdk
description: Upgrade Expo SDK / React Native for the whole monorepo (all apps + template + shared packages). Use when the user asks to upgrade Expo, React Native, React, or fix "incompatible version" warnings.
---

# Upgrade the Expo SDK (repo-wide)

All apps share one SDK because node_modules is hoisted. Never upgrade a single app.

1. Read the release notes and upgrade guide for the target SDK
   (`https://expo.dev/changelog`, `https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/`).
   Note breaking changes that touch our code (Expo Router, reanimated, etc.).
2. Get the exact versions: scaffold a reference project in a scratch dir
   (`npx create-expo-app@latest ref --template default --no-install`) and read its `package.json`.
3. Update versions in `templates/expo-app/package.json`, every `apps/*/package.json` (Expo apps),
   and `@types/react` / `typescript` in `packages/*`. Alternatively in each app:
   `npx expo install expo@^<sdk>.0.0 --fix`.
4. `pnpm install` at the root.
5. Apply code migrations from the release notes; update `CLAUDE.md`, `README.md` and skills that
   mention the SDK version.
6. Verify: `pnpm check`, `pnpm --filter <app> export:android` for every app, and
   `npx expo-doctor@latest` in each app if expo.dev is reachable.
7. Bump each app's `expo.version` minor; a new native build is required (no OTA across SDKs).
