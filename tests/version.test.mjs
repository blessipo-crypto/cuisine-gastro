import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const gradle = readFileSync(new URL('../android/app/build.gradle', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');

test('le package porte le nom du projet', () => {
  assert.equal(pkg.name, 'cuisine-gastro');
});

test('la version Android suit la version du package', () => {
  assert.match(gradle, new RegExp(`versionName "${pkg.version.replaceAll('.', '\\.')}"`));
});

test('la version affichée dans l\'app suit la version du package', () => {
  assert.ok(app.includes(`Version ${pkg.version}`));
});

test('aucune dépendance morte connue', () => {
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const dead of ['@google/genai', 'express', 'dotenv', '@types/express']) {
    assert.equal(deps[dead], undefined, `${dead} ne doit plus être installé`);
  }
});
