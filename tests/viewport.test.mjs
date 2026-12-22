import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const index = read('index.html');
const css = read('src/index.css');
const intro = read('src/components/IntroOverlay.tsx');
const app = read('src/App.tsx');

test('viewport verrouille : pas de zoom/pan horizontal dans la WebView (1.9.6)', () => {
  assert.match(index, /width=device-width, initial-scale=1\.0, maximum-scale=1\.0, user-scalable=no/);
});

test('html, body et #root clips horizontalement, sans overscroll lateral', () => {
  assert.ok((css.match(/overflow-x: clip;/g) ?? []).length >= 3);
  assert.ok((css.match(/overscroll-behavior-x: none;/g) ?? []).length >= 3);
  assert.match(css, /#root \{\s+width: 100%;\s+max-width: 100%;/);
});

test('intro centree sans 100vw, gestes horizontaux neutralises', () => {
  assert.doesNotMatch(intro, /100vw/);
  assert.match(intro, /min\(100%, calc\(100dvh \* 9 \/ 16\)\)/);
  assert.match(intro, /overflow-hidden touch-none/);
});

test('racine app et conteneur swipe bornes a la largeur ecran', () => {
  assert.match(app, /h-\[100dvh\] w-full max-w-full/);
  assert.match(app, /flex-1 min-w-0 max-w-full swipe-tabs-container/);
  assert.match(css, /\.swipe-tabs-container \{[^}]*max-width: 100%;[^}]*min-width: 0;/s);
  assert.match(css, /\.swipe-tab-panel \{[^}]*max-width: 100%;/s);
});
