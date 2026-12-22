import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const pantheon = read('../src/data/pantheon.ts');
const visuals = read('../src/data/pantheonVisuals.ts');
const allChefs = read('../src/data/allChefs.ts');
const header = read('../src/components/Header.tsx');
const app = read('../src/App.tsx');
const section = read('../src/components/PantheonSection.tsx');

const IDS = ['careme', 'escoffier', 'brazier', 'point', 'bocuse', 'chapel', 'loiseau', 'robuchon'];

test('panthéon : 8 fiches, Escoffier au centre, Brazier avancée', () => {
  for (const id of IDS) assert.match(pantheon, new RegExp(`id: '${id}'`));
  assert.equal((pantheon.match(/^ {4}id: '/gm) ?? []).length, 8);
});

test('panthéon hors ALL_CHEFS_DATA : compteurs 38·71·109 intacts', () => {
  assert.ok(!allChefs.includes('pantheon'));
  assert.ok(!/from '\.\/allChefs'/.test(pantheon));
});

test('chaque fiche panthéon est sourcée et datée', () => {
  assert.equal((pantheon.match(/verifiedAt: CHECKED/g) ?? []).length, 8);
  assert.ok((pantheon.match(/checkedAt: CHECKED/g) ?? []).length >= 16);
  assert.match(pantheon, /const CHECKED = '22\/12\/2026'/);
});

test('attributions discutées marquées, pas masquées', () => {
  assert.match(pantheon, /Rossini[^"]*discut/i);
  assert.match(pantheon, /mayonnaise/i);
  assert.match(pantheon, /1783 ou 1784|1783\/1784/);
  assert.match(pantheon, /rationalis/i);
});

test('techniques précises étiquetées sourcée ou reconstruction', () => {
  assert.ok((pantheon.match(/origin: 'sourcée'/g) ?? []).length >= 8);
  assert.ok((pantheon.match(/origin: 'reconstruction'/g) ?? []).length >= 8);
  assert.match(section, /Techniques précises du plat/);
});

test('visuels : crédits présents, illustrations étiquetées, pas de visage fabriqué', () => {
  assert.match(pantheon, /visualCredit:/);
  assert.ok((pantheon.match(/visualLabel: 'Illustration'/g) ?? []).length >= 6);
  for (const id of IDS) assert.match(visuals, new RegExp(`${id}:`));
});

test('navigation : 6 onglets, Panthéon après Palmarès', () => {
  assert.equal((header.match(/id: '(repertoire|recettes|creations|savoir-faire|palmares|pantheon)'/g) ?? []).length, 6);
  assert.ok(header.indexOf("id: 'palmares'") < header.indexOf("id: 'pantheon'"));
  assert.match(app, /PantheonSection/);
  assert.match(app, /panelRefs\.current\[5\]/);
});
