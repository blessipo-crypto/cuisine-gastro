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
const lot2 = read('../src/data/lot2Monographies.ts');
const lotFrance = read('../src/data/lotFranceMonographies.ts');
const lotMonde = read('../src/data/lotMondeMonographies.ts');
const villaPhotos = read('../src/data/villaMadiePhotos.ts');
const modal = read('../src/components/ChefMonographModal.tsx');

const countIds = (src) => (src.match(/^ {4}id: '/gm) ?? []).length;

test('compteurs dynamiques après lot monde : 42 monographies, 68 à compléter, 110 chefs (scission Sühring/Gaggan)', () => {
  const monographies = countIds(chefs) + countIds(lot1) + countIds(lot2) + countIds(lotFrance) + countIds(lotMonde);
  const aCompleter = countIds(world);
  assert.equal(monographies, 42);
  assert.equal(aCompleter, 68);
  assert.equal(monographies + aCompleter, 110);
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

test('lot 2 : 4 monographies monde sourcées, datées, illustration étiquetée', () => {
  for (const name of ['Disfrutar', 'Maaemo', 'Odette', 'Le Bernardin', 'Mateu Casañas', 'Esben Holmboe Bang', 'Julien Royer', 'Éric Ripert']) {
    assert.ok(lot2.includes(name), `${name} doit être dans le lot 2`);
  }
  assert.equal((lot2.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lot2.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lot2.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.equal((lot2.match(/Illustration IA originale/g) ?? []).length, 4);
  const urls = lot2.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 8, 'au moins 2 sources par fiche');
  assert.ok((lot2.match(/checkedAt: CHECKED/g) ?? []).length >= 8);
  assert.ok(!lot2.includes("url: ''"), 'aucun lien de source vide');
  assert.equal((lot2.match(/Reconstruction technique/g) ?? []).length, 4);
  // plats sourcés nommés
  for (const dish of ['panchino au caviar', 'langoustine au beurre de pin', 'pigeon en croûte de poivre de kampot', 'thon jaune émincé']) {
    assert.ok(lot2.toLowerCase().includes(dish), `plat sourcé manquant : ${dish}`);
  }
  // statuts datés francs
  assert.match(lot2, /rouverte en décembre 2025/);
  assert.match(lot2, /Étoiles perdues lors du déménagement/);
});

test('lot 2 promus : plus dans les fiches à compléter', () => {
  for (const id of ['disfrutar-barcelone', 'esben-holmboe-bang-maaemo', 'julien-royer-odette-singapour', 'eric-ripert-le-bernardin']) {
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
    assert.ok(lot2.includes(id), `${id} doit être en monographie lot 2`);
  }
});

test('Alinea corrigé : 2 étoiles depuis 2025, sans promotion ni exposition', () => {
  assert.ok(world.includes('grant-achatz-alinea-chicago'));
  assert.match(world, /Deux étoiles depuis la sélection 2025/);
  assert.ok(!lot2.includes('Alinea'));
  const exposed = world.slice(world.indexOf('export const WORLD_CHEFS_DATA'));
  for (const banned of ['signatureRecipe', 'gallery', 'signatureDish']) {
    assert.ok(!exposed.includes(banned));
  }
});

test('lot France : Villa Madie créée, 3 Bretons promus, sources datées', () => {
  for (const name of ['Dimitri Droisneau', 'Virginie Giboire', 'Julien Lemarié', 'Lionel Hénaff']) {
    assert.ok(lotFrance.includes(name), `${name} doit être dans le lot France`);
  }
  assert.equal((lotFrance.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotFrance.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  const urls = lotFrance.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 16, 'au moins 4 sources par fiche');
  assert.ok(!lotFrance.includes("url: ''"));
  for (const id of ['lionel-henaff-allium-quimper', 'virginie-giboire-racines-rennes', 'julien-lemarie-ima-rennes']) {
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
    assert.ok(lotFrance.includes(id), `${id} doit être en monographie lot France`);
  }
  // corrections franches
  assert.ok(lotFrance.includes('racines-restaurant.fr'));
  assert.ok(!lotFrance.includes('racines-rennes.fr'));
  assert.match(lotFrance, /birthYear: 1977/);
  assert.match(lotFrance, /fermeture saisonnière/);
  assert.match(lotFrance, /21 décembre au 17 mars/);
});

test('Villa Madie : photos de Phil créditées, galerie à la demande, pigeon pas signature', () => {
  assert.ok(lotFrance.includes("illustrationLabel: 'Photo : Phil'"));
  assert.ok(lotFrance.includes('Photo personnelle de Phil'));
  assert.match(lotFrance, /n’est pas le plat signature/);
  assert.equal((villaPhotos.match(/PHOTO_VILLA_MADIE_/g) ?? []).length, 5);
  assert.ok(villaPhotos.includes('EXIF supprimé'));
  assert.ok(!/GPS|Exif|exif:/.test(villaPhotos.replace('EXIF supprimé', '')));
  assert.ok(modal.includes("import('../data/villaMadiePhotos')"), 'galerie chargée à la demande');
  assert.ok(modal.includes('Photo : Phil'));
});

test('techniques précises par plat : présentes, étiquetées sourcée ou reconstruction', () => {
  assert.equal((lotFrance.match(/dishTechniques: \[/g) ?? []).length, 4);
  assert.ok((lotFrance.match(/origin: 'sourcée'/g) ?? []).length >= 8);
  assert.ok((lotFrance.match(/origin: 'reconstruction'/g) ?? []).length >= 4);
  assert.ok(modal.includes('Techniques précises du plat'));
});

test('lot monde 1.5.1 : 4 promotions sourcées, datées, illustration étiquetée', () => {
  for (const name of ['Bittor Arginzoniz', 'Rasmus Kofoed', 'Mingoo Kang', 'Enrique Olvera']) {
    assert.ok(lotMonde.includes(name), `${name} doit être dans le lot monde`);
  }
  assert.equal((lotMonde.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotMonde.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lotMonde.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.ok((lotMonde.match(/Illustration IA originale/g) ?? []).length >= 4);
  const urls = lotMonde.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 16, 'au moins 4 sources par fiche');
  assert.ok(!lotMonde.includes("url: ''"));
  assert.equal((lotMonde.match(/Reconstruction technique/g) ?? []).length, 4);
  assert.equal((lotMonde.match(/dishTechniques: \[/g) ?? []).length, 4);
  assert.ok((lotMonde.match(/origin: 'sourcée'/g) ?? []).length >= 8);
  assert.ok((lotMonde.match(/origin: 'reconstruction'/g) ?? []).length >= 4);
  for (const id of ['victor-arguinzoniz-etxebarri', 'rasmus-kofoed-geranium', 'mingoo-kang-mingles-seoul', 'enrique-olvera-pujol-mexico']) {
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
    assert.ok(lotMonde.includes(id));
  }
  // honnêteté : divergences et absences dites
  assert.match(lotMonde, /renoncement revendiqué aux plats signatures/);
  assert.match(lotMonde, /Âges datés, jamais de chiffre sec/);
  assert.match(lotMonde, /Correspondances divergentes/);
});

test('corrections 1.5.1 : De Librije digne, Sühring et Gaggan scindés', () => {
  assert.match(world, /Jonnie Boer mort le 23 avril 2025/);
  assert.match(world, /Nelson Tanate/);
  assert.ok(world.includes('freres-suhring-bangkok'));
  assert.ok(world.includes('gaggan-anand-bangkok'));
  assert.ok(!world.includes('Gaggan Anand & Suhring'));
  assert.match(world, /Trois étoiles depuis le guide Thaïlande 2026/);
  assert.match(world, /Une étoile depuis le guide Thaïlande 2026/);
});
