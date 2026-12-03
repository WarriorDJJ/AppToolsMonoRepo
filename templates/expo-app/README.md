# __DISPLAY_NAME__

Android app (`__ANDROID_PACKAGE__`) built with Expo SDK 58 + Expo Router.

## Develop

```bash
pnpm --filter __APP_NAME__ start      # dev server (scan QR with Expo Go / dev build)
pnpm --filter __APP_NAME__ web        # quick preview in a browser
pnpm --filter __APP_NAME__ android    # open on a connected device / emulator
```

## Check

```bash
pnpm --filter __APP_NAME__ lint
pnpm --filter __APP_NAME__ typecheck
pnpm --filter __APP_NAME__ export:android   # verifies the Android JS bundle builds
```

## Build & release

See `.claude/skills/android-release/SKILL.md` at the repo root.
