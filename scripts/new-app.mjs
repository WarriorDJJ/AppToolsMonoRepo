#!/usr/bin/env node
// Scaffold a new app into apps/<name> from templates/<template>.
//
// Usage:
//   pnpm new-app <name> [--display-name "My App"] [--package com.example.myapp] [--template expo-app]
//
// <name> must be kebab-case (e.g. "expense-tracker"). It becomes the folder,
// the workspace package name and the Expo slug.

import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(readFileSync(join(root, 'apptools.config.json'), 'utf8'));

function fail(msg) {
  console.error(`\n✖ ${msg}\n`);
  console.error('Usage: pnpm new-app <kebab-name> [--display-name "My App"] [--package com.x.y] [--template expo-app]');
  process.exit(1);
}

const args = process.argv.slice(2);
const opts = {};
const positional = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const key = a.slice(2);
    const val = args[i + 1];
    if (val === undefined || val.startsWith('--')) fail(`Missing value for ${a}`);
    opts[key] = val;
    i++;
  } else {
    positional.push(a);
  }
}

const name = positional[0];
if (!name) fail('App name is required.');
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) fail(`"${name}" is not kebab-case (e.g. "expense-tracker").`);

const template = opts.template ?? config.template ?? 'expo-app';
const templateDir = join(root, 'templates', template);
if (!existsSync(templateDir)) {
  const available = readdirSync(join(root, 'templates')).join(', ');
  fail(`Template "${template}" not found. Available: ${available}`);
}

const appDir = join(root, 'apps', name);
if (existsSync(appDir)) fail(`apps/${name} already exists.`);

const displayName =
  opts['display-name'] ?? name.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const compact = name.replace(/-/g, '');
const androidPackage = opts.package ?? `${config.androidPackagePrefix}.${compact}`;
if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(androidPackage)) {
  fail(`"${androidPackage}" is not a valid Android package id (e.g. com.example.myapp).`);
}

const replacements = {
  __APP_NAME__: name,
  __DISPLAY_NAME__: displayName,
  __ANDROID_PACKAGE__: androidPackage,
  __SCHEME__: compact,
};

const TEXT_EXT = /\.(json|js|mjs|cjs|ts|tsx|md|yaml|yml|gradle|kts|kt|xml|properties|txt)$/;

cpSync(templateDir, appDir, {
  recursive: true,
  filter: (src) => !/[\\/](node_modules|\.expo|android|ios|dist)([\\/]|$)/.test(relative(templateDir, src)),
});

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p);
    else if (TEXT_EXT.test(entry)) {
      let text = readFileSync(p, 'utf8');
      for (const [k, v] of Object.entries(replacements)) text = text.replaceAll(k, v);
      writeFileSync(p, text);
    }
  }
}
walk(appDir);

console.log(`
✔ Created apps/${name}
    display name:    ${displayName}
    android package: ${androidPackage}
    template:        ${template}

Next:
  pnpm install
  pnpm --filter ${name} start
`);
