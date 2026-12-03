# AppTools Monorepo

A collection of Android apps. Each app lives in `apps/`, and they share UI and config from `packages/`.
Default stack: **Expo (React Native) SDK 58 + Expo Router + TypeScript**, managed with **pnpm workspaces + Turborepo**.

## Quick start

```bash
corepack enable          # gives you the pinned pnpm version
pnpm install
pnpm new-app my-app --display-name "My App"
pnpm install
pnpm --filter my-app start    # scan the QR code with Expo Go on your Android phone
```

## Everyday commands

| Command | What it does |
|---|---|
| `pnpm apps` | List all apps with package id + version |
| `pnpm new-app <name>` | Scaffold `apps/<name>` from `templates/expo-app` |
| `pnpm check` | Lint + typecheck everything |
| `pnpm --filter <app> start` / `web` / `android` | Run an app |
| `pnpm --filter <app> export:android` | Verify the Android bundle builds |
| `pnpm --filter <app> build:preview` | EAS cloud build → installable APK |
| `pnpm --filter <app> build:prod` | EAS cloud build → Play Store AAB |

## Structure

```
apps/                 your apps (one folder each)
packages/ui           @apptools/ui — shared components & theme
packages/tsconfig     shared TypeScript config
templates/expo-app    template used by `pnpm new-app`
scripts/              repo tooling
apptools.config.json  defaults (Android package prefix, default template)
.claude/              Claude Code skills & settings
```

## Working with Claude Code

`CLAUDE.md` documents the conventions. Skills in `.claude/skills/`:

- **new-app**: scaffold and build out a new app (Expo, or another stack like native Kotlin)
- **edit-app**: change an existing app safely and verify it
- **android-release**: EAS builds, signing, Play Store submission, OTA updates
- **shared-package**: create/change `@apptools/*` packages
- **upgrade-expo-sdk**: repo-wide Expo / React Native upgrades

The official Expo Claude plugin is enabled in `.claude/settings.json`.

## Configure first

Set `androidPackagePrefix` in `apptools.config.json` to your reverse domain (e.g. `com.yourcompany`)
before creating apps. Package ids can't change after a Play Store release.
