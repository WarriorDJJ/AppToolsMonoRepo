#!/usr/bin/env node
// Print every app in apps/ with its display name, Android package and version.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const appsDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'apps');
const rows = [];
for (const name of readdirSync(appsDir, { withFileTypes: true })) {
  if (!name.isDirectory()) continue;
  const dir = join(appsDir, name.name);
  const appJson = join(dir, 'app.json');
  if (existsSync(appJson)) {
    const { expo } = JSON.parse(readFileSync(appJson, 'utf8'));
    rows.push([name.name, 'expo', expo.name, expo.android?.package ?? '-', `${expo.version} (${expo.android?.versionCode ?? '-'})`]);
  } else {
    rows.push([name.name, existsSync(join(dir, 'settings.gradle.kts')) ? 'native' : '?', '-', '-', '-']);
  }
}
if (!rows.length) {
  console.log('No apps yet. Create one with: pnpm new-app <name>');
} else {
  console.table(rows.map(([folder, type, display, pkg, version]) => ({ folder, type, display, pkg, version })));
}
