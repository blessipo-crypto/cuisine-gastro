import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const chefs = read('../src/data/chefs.ts');
const world = read('../src/data/worldRestaurants.ts');
const types = read('../src/types/chef.ts');
const app = read('../src/App.tsx');
const card = read('../src/components/ChefCard.tsx');

const countIds = (src) => (src.match(/^ {4}id: '/gm) ?? []).length;

test('26 monographies et 80 fiches à compléter', () => {
  assert.equal(countIds(chefs), 26);
  assert.equal(countIds(world), 80);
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
