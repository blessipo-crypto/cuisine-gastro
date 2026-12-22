import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const chefs = read('../src/data/chefs.ts');
const world = read('../src/data/worldRestaurants.ts');
const types = read('../src/types/chef.ts');
const app = read('../src/App.tsx');
const card = read('../src/components/ChefCard.tsx');
const lot1 = read('../src/data/lot1Monographies.ts');
const modal = read('../src/components/ChefMonographModal.tsx');

const countIds = (src) => (src.match(/^ {4}id: '/gm) ?? []).length;

test('compteurs dynamiques après lot 1 : 30 monographies, 78 à compléter, 108 chefs', () => {
  const monographies = countIds(chefs) + countIds(lot1);
  const aCompleter = countIds(world);
  assert.equal(monographies, 30);
  assert.equal(aCompleter, 78);
  assert.equal(monographies + aCompleter, 108);
});

test('le statut de fiche est explicite et la recette optionnelle', () => {
  assert.match(types, /ficheStatus: FicheStatus/);
  assert.match(types, /signatureRecipe\?: SignatureRecipe/);
  assert.match(chefs, /ficheStatus: 'monographie'/);
  assert.match(world, /ficheStatus: 'a-completer'/);
});

test('aucune génération par gabarit dans les fiches monde', () => {
  for (const banned of ['templateMetaId', 'photoUrl', 'Produit principal noble', 'ASSETS.', 'CHEF_TECHNICAL_META']) {
    assert.ok(!world.includes(banned), `${banned} ne doit plus exister dans worldRestaurants.ts`);
  }
});

test('les fiches à compléter n\'exposent ni recette, ni galerie, ni plat', () => {
  const exposed = world.slice(world.indexOf('export const WORLD_CHEFS_DATA'));
  for (const banned of ['signatureRecipe', 'gallery', 'signatureDish', 'dishSubtitle', 'winePairing', 'culinaryJourney', 'starHistory']) {
    assert.ok(!exposed.includes(banned), `${banned} ne doit pas être exposé pour les fiches à compléter`);
  }
});

test('recherche et carte ne présentent rien de fabriqué pour les 80', () => {
  assert.match(app, /chef\.signatureRecipe\?\.title/);
  assert.match(app, /chef\.signatureRecipe\?\.ingredients/);
  assert.ok(card.includes('À compléter'));
  assert.match(card, /recipe && coverImage \?/);
});

test('lot 1 : 4 monographies sourcées, datées, illustration étiquetée', () => {
  for (const name of ['Gérald Passédat', 'Édouard Loubet', 'Hugo Roellinger', 'Ronan Kervarrec']) {
    assert.ok(lot1.includes(name), `${name} doit être dans le lot 1`);
  }
  assert.equal((lot1.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lot1.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lot1.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.equal((lot1.match(/Illustration IA originale/g) ?? []).length, 4);
  // sources non vides, liens https, dates présentes
  const urls = lot1.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 16, 'au moins 4 sources par fiche');
  assert.ok((lot1.match(/checkedAt: CHECKED/g) ?? []).length >= 16);
  assert.ok(!lot1.includes("url: ''"), 'aucun lien de source vide');
  // plat sourcé et recette présentée comme reconstruction
  assert.equal((lot1.match(/Reconstruction technique/g) ?? []).length, 4);
  assert.ok(modal.includes('Vérifié le'));
  assert.ok(modal.includes('Sources'));
  assert.ok(card.includes('illustrationLabel'));
});

test('Passédat et Loubet : parcours datés, statut actuel franc', () => {
  assert.match(lot1, /Cession annoncée en novembre 2026/);
  assert.match(lot1, /Capelongue vendu en 2020/);
  assert.match(lot1, /Le Grizzly/);
});

test('Bellin gardé, fermé en 2026, sans plat ni photo exposés', () => {
  assert.ok(world.includes('Olivier Bellin'));
  assert.match(world, /Fermé en 2026/);
  const exposed = world.slice(world.indexOf('export const WORLD_CHEFS_DATA'));
  for (const banned of ['signatureRecipe', 'gallery', 'signatureDish']) {
    assert.ok(!exposed.includes(banned));
  }
  assert.ok(card.includes('houseStatus'));
  assert.ok(modal.includes('houseStatus'));
});

test('Roellinger et Kervarrec promus : plus dans les fiches à compléter', () => {
  assert.ok(!world.includes('hugo-roellinger-coquillage'));
  assert.ok(!world.includes('ronan-kervarrec-saison-rennes'));
});
