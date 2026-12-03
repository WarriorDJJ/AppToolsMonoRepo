---
name: shared-package
description: Create or change shared code in packages/ (e.g. @apptools/ui, or a new @apptools/<name> package for hooks, API clients, utils) used by several apps.
---

# Shared packages

Packages live in `packages/<name>`, are named `@apptools/<name>`, and ship **TypeScript source** —
Metro compiles them for each app, so there is no build step.

## Create a new package

```
packages/<name>/
  package.json   { "name": "@apptools/<name>", "private": true, "main": "src/index.ts", "types": "src/index.ts",
                   "scripts": { "typecheck": "tsc --noEmit" },
                   "devDependencies": { "@apptools/tsconfig": "workspace:*", "typescript": "<same as template>" } }
  tsconfig.json  { "extends": "@apptools/tsconfig/base.json", "include": ["src/**/*"] }
  src/index.ts
  README.md
```

Copy the exact `typescript` / `@types/react` versions from `templates/expo-app/package.json`.

## Rules

- React / React Native / Expo modules are **peerDependencies** (`"*"`) — never regular dependencies,
  or you'll get duplicate React copies.
- If the package needs an Expo module, every app that uses the package must `npx expo install` it.
- No imports from `apps/*`. Keep packages free of app-specific copy or config.
- Use a package from an app: add `"@apptools/<name>": "workspace:*"` to the app's dependencies, `pnpm install`.
- To make every *new* app get it, add it to `templates/expo-app/package.json` as well.

## Changing an existing package

Changes affect every app. After editing: `pnpm check` (all workspaces) and `export:android` for each
app that imports the changed code (`grep -rl "@apptools/<name>" apps/*/src`). Avoid breaking API
changes; if unavoidable, update all call sites in the same commit.
