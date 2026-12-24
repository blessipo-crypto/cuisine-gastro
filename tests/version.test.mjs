import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');

const pkg = JSON.parse(read('../package.json'));
const lock = JSON.parse(read('../package-lock.json'));
const gradle = read('../android/app/build.gradle');
const app = read('../src/App.tsx');
const header = read('../src/components/Header.tsx');
const versionTs = read('../src/version.ts');
const viteConfig = read('../vite.config.ts');

test('le package porte le nom du projet', () => {
  assert.equal(pkg.name, 'cuisine-gastro');
});

test('le lockfile suit la version du package', () => {
  assert.equal(lock.version, pkg.version);
  assert.equal(lock.packages[''].version, pkg.version);
});

test('la version Android suit la version du package', () => {
  assert.match(gradle, new RegExp(`versionName "${pkg.version.replaceAll('.', '\\.')}"`));
  assert.match(gradle, /versionCode [1-9]\d*/);
});

test('la version affichée vient de package.json, source unique', () => {
  // Injection au build depuis package.json, lecture via src/version.ts.
  assert.match(viteConfig, /__APP_VERSION__/);
  assert.match(viteConfig, /package\.json/);
  assert.match(versionTs, /export const APP_VERSION/);
  // En-tête toujours visible (sans chercher) + pied de page.
  assert.match(header, /APP_VERSION/);
  assert.match(app, /Version \{APP_VERSION\}/);
});

test('aucun numéro de version écrit en dur dans l\'interface', () => {
  // Les mentions historiques en commentaire (ex. fluidité 1.9.9) restent
  // permises ; ce qui est interdit, c'est la version courante en dur et
  // tout affichage « Version X.Y.Z » / « vX.Y.Z » codé dans le JSX.
  const escaped = pkg.version.replaceAll('.', '\\.');
  for (const [name, source] of [['App.tsx', app], ['Header.tsx', header], ['version.ts', versionTs]]) {
    assert.doesNotMatch(source, new RegExp(`\\b${escaped}\\b`), `${name} ne doit pas contenir la version courante en dur`);
    assert.doesNotMatch(source, /[Vv]ersion \d+\.\d+\.\d+/, `${name} ne doit pas afficher une version en dur`);
  }
});

test('aucune dépendance morte connue', () => {
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const dead of ['@google/genai', 'express', 'dotenv', '@types/express']) {
    assert.equal(deps[dead], undefined, `${dead} ne doit plus être installé`);
  }
});
