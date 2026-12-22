import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const intro = readFileSync(new URL('../src/components/IntroOverlay.tsx', import.meta.url), 'utf8');
const brand = readFileSync(new URL('../src/components/BrandMark.tsx', import.meta.url), 'utf8');
const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const icon = readFileSync(new URL('../public/icon.svg', import.meta.url), 'utf8');

test('mode sombre noir et or par défaut, clair en option mémorisée', () => {
  assert.match(app, /atlas_chefs_etoiles_theme_v2/);
  assert.match(app, /getItem\(THEME_STORAGE_KEY\) !== 'light'/);
  assert.match(indexHtml, /classList\.add\('dark'\)/);
});

test('intro à chaque ouverture, désactivable, skippable, son activé par défaut', () => {
  assert.match(app, /des_etoiles_intro_v1/);
  assert.match(app, /des_etoiles_intro_son_v2/);
  assert.match(app, /getItem\(INTRO_SOUND_STORAGE_KEY\) !== 'off'/);
  assert.match(app, /Intro à l’ouverture/);
  assert.match(intro, /onClick=\{onEnter\}/);
  assert.match(intro, /object-contain/);
  assert.match(intro, /bg-black/);
});

test('identité Direction B : icône et bouton d’entrée noir et or', () => {
  assert.match(brand, /le ciel étoilé/);
  assert.match(brand, /EntryButton/);
  assert.match(icon, /Direction B/);
  assert.match(icon, /#0B0B0D/);
});

test('phrase de Phil présente avec son nom', () => {
  assert.match(app, /conçu par mon cerveau/);
  assert.match(app, /— Phil/);
});
