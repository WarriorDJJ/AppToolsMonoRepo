# AppTools Monorepo

A monorepo of Android apps. **Default stack: Expo (React Native) SDK 58 + Expo Router + TypeScript.**
Other stacks (e.g. native Kotlin/Compose) are allowed per app — see the `new-app` skill.

## Layout

```
apps/<app-name>/        one folder per app (kebab-case). Each is a pnpm workspace package named <app-name>
packages/ui/            @apptools/ui — shared themed components + design tokens
packages/tsconfig/      @apptools/tsconfig — shared TS config (apps extend base.json)
templates/expo-app/     template copied by `pnpm new-app` (placeholders: __APP_NAME__ etc.)
scripts/                new-app.mjs (scaffolder), list-apps.mjs
apptools.config.json    repo defaults: androidPackagePrefix, default template
.claude/skills/         workflows: new-app, edit-app, android-release, shared-package, upgrade-expo-sdk
```

## Commands (run from repo root)

```bash
pnpm install                         # always from root — one lockfile for the whole repo
pnpm new-app <name>                  # scaffold apps/<name> (then pnpm install)
pnpm apps                            # list apps, package ids and versions
pnpm check                           # lint + typecheck every workspace (turbo)
pnpm --filter <app> start            # dev server for one app
pnpm --filter <app> web              # browser preview (handy when no device/emulator)
pnpm --filter <app> export:android   # bundle Android JS — the cheapest "does it build" check
cd apps/<app> && npx expo install <pkg>   # add a dependency (NOT pnpm add) — picks SDK-compatible versions
```

## Rules

- **Expo changes fast — don't trust memory.** Before using an Expo/EAS/RN API, check the versioned
  docs for the SDK in the app's `package.json`: `https://docs.expo.dev/versions/v58.0.0/` and
  `https://docs.expo.dev/llms.txt`. Use Context7 for other libraries.
- **One Expo SDK / React Native version across the repo.** node_modules is hoisted (`.npmrc`), so
  mismatched versions between apps break builds. Upgrades happen repo-wide (skill `upgrade-expo-sdk`).
- Add deps with `npx expo install <pkg>` inside the app dir, then `pnpm install` at root.
- `android/` and `ios/` in Expo apps are generated (CNG) and gitignored. Never hand-edit them; configure
  native behaviour in `app.json` + config plugins.
- Routes live in `apps/<app>/src/app/` (every file is a screen; `_layout.tsx` = navigator). Non-route code
  goes in `src/components`, `src/hooks`, `src/lib`, etc. Import with the `@/` alias.
- Reuse `@apptools/ui` before writing new primitives. Promote a component to `packages/ui` once a second
  app needs it. Shared packages ship TypeScript source (no build step) and must not depend on any app.
- Apps never import from other apps.
- Android package ids are permanent once published to Play — don't change `android.package` on a released app.
- Never commit keystores, `google-services.json`, service-account keys or `.env` files.
- Before calling work done: `pnpm check` and `pnpm --filter <app> export:android` must pass.

## Environment notes

Cloud sessions have no Android SDK/emulator, and expo.dev / dl.google.com may be blocked by the network
policy. JS-level verification (lint, typecheck, `expo export`, `web` preview with Playwright) works;
native builds run on EAS (`eas build`) or on the user's machine.
