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
const lotFrance2 = read('../src/data/lotFrance2Monographies.ts');
const lotMonde2 = read('../src/data/lotMonde2Monographies.ts');
const lotRegions = read('../src/data/lotRegionsMonographies.ts');
const lotMondeDecouverte = read('../src/data/lotMondeDecouverteMonographies.ts');
const lotHorsMichelin = read('../src/data/lotHorsMichelinMonographies.ts');
const lotLiban = read('../src/data/lotLibanMonographies.ts');
const searchBarHors = read('../src/components/SearchAndIndexBar.tsx');
const michelinStars = read('../src/components/MichelinStars.tsx');
const searchBar = read('../src/components/SearchAndIndexBar.tsx');
const carroPhoto = read('../src/data/carroPhoto.ts');
const villaPhotos = read('../src/data/villaMadiePhotos.ts');
const modal = read('../src/components/ChefMonographModal.tsx');
const contactMeta = read('../src/data/contactMeta.ts');
const readme = read('../README.md');

const countIds = (src) => (src.match(/^ {4}id: '/gm) ?? []).length;

test('compteurs dynamiques après scission Central / Maz : 65 monographies, 62 à compléter, 127 chefs', () => {
  const monographies = countIds(chefs) + countIds(lot1) + countIds(lot2) + countIds(lotFrance) + countIds(lotMonde) + countIds(lotFrance2) + countIds(lotMonde2) + countIds(lotRegions) + countIds(lotMondeDecouverte) + countIds(lotHorsMichelin) + countIds(lotLiban);
  const aCompleter = countIds(world);
  assert.equal(monographies, 65);
  assert.equal(aCompleter, 62);
  assert.equal(monographies + aCompleter, 127);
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

const blockById = (src, id) => {
  const marker = `    id: '${id}',`;
  const start = src.indexOf(marker);
  assert.notEqual(start, -1, `fiche introuvable : ${id}`);
  const rest = src.slice(start + marker.length);
  const nextRel = rest.search(/\r?\n {4}id: '|\r?\n\];/);
  return nextRel === -1 ? src.slice(start) : src.slice(start, start + marker.length + nextRel);
};

test('Édouard Loubet : stars: 0, statut historique conservé et total d’étoiles aligné (audit point 2)', () => {
  const loubet = blockById(lot1, 'edouard-loubet-capelongue-grizzly');
  assert.match(loubet, /^ {4}stars: 0,/m);
  assert.match(loubet, /^ {4}firstStarYear: 1995,/m);
  assert.match(loubet, /^ {4}starYear: 1999,/m);
  assert.match(loubet, /Années 2000 — 2020/);
  assert.match(
    loubet,
    /Capelongue vendu en 2020 ; aujourd’hui Le Grizzly, plateau de Beauregard\. Les deux étoiles sont historiques \(1995-2020\), pas actuelles\./,
  );
  assert.match(contactMeta, /'edouard-loubet-capelongue-grizzly': \{ contactStatus: 'sans-etablissement', michelinUrls: \[\]/);
  assert.match(app, /if \(selectedStars !== 'all' && chef\.stars !== selectedStars\) return false;/);

  const sources = [
    chefs, lot1, lot2, lotFrance, lotMonde, lotFrance2, lotMonde2,
    lotRegions, lotMondeDecouverte, lotHorsMichelin, lotLiban, world,
  ];
  const seen = new Set();
  let totalStars = 0;
  const twoStarIds = [];
  for (const src of sources) {
    for (const block of src.split(/(?=^ {4}id: ')/gm).slice(1)) {
      const id = block.match(/^ {4}id: '([^']+)'/)?.[1];
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const starsMatch = block.match(/^ {4}stars: (\d),/m);
      assert.ok(starsMatch, `stars manquant pour ${id}`);
      const stars = Number(starsMatch[1]);
      totalStars += stars;
      if (stars === 2) twoStarIds.push(id);
    }
  }
  assert.equal(seen.size, 127);
  assert.ok(!twoStarIds.includes('edouard-loubet-capelongue-grizzly'));
  const announced = readme.match(/\*\*(\d+) étoiles actuelles\*\*/);
  assert.ok(announced, 'total d’étoiles actuelles manquant dans README.md');
  assert.equal(totalStars, Number(announced[1]));
  assert.equal(totalStars, 257);
  assert.ok(!readme.includes('259'), 'README.md ne doit plus annoncer 259 étoiles');
});

test('Bellin gardé, fermé en 2026, monographie de parcours datée (1.6.0)', () => {
  assert.ok(!world.includes('olivier-bellin-glazicks-plomodiern'));
  assert.ok(lotFrance2.includes('Olivier Bellin'));
  assert.match(lotFrance2, /Table gastronomique fermée définitivement — septembre 2026/);
  assert.match(lotFrance2, /stars: 0,/);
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

test('corrections 1.5.2 : 14 fiches, distinctions actuelles franches, sources datées', () => {
  const all = chefs + world;
  // distinctions actuelles corrigées
  for (const txt of [
    '2 étoiles — 3 étoiles de 1981 à 2024',
    '3 étoiles + étoile verte — 3e étoile 2020, perdue 2023, retrouvée le 31 mars 2025',
    'Bib Gourmand, plus d’étoile — 2 étoiles 2010-2020',
    '1 étoile — 3 étoiles rendues en 2017, 2 étoiles réattribuées en 2019, rétrogradation à 1 étoile annoncée le 10 mars 2026',
    '2 étoiles, jamais 3 — 2e étoile en 2014',
    'Sans étoile actuellement — 3 étoiles de 2021 à 2025',
    'rouvert le 5 août 2026 sans étoile',
    'Fermée définitivement — Andrée et Stéphane Rosier, après 17 ans',
    'Fermé au printemps 2026 (dernier service fin mars 2026) — 3 étoiles de 2009 à 2025',
    'Fermeture annoncée le 24 août 2026',
    'définitive ou saisonnière selon les sources',
    'Selected sans étoile — étoile perdue en 2022, maison ouverte',
    'liquidation le 16 avril 2025, reprise annoncée en 2026 à re-vérifier',
    'ex-Château de Coatguelen devenu Château de Boisgelin',
    'devenu Rivage en 2024, reprise Le Morlec',
    'Jamais étoilée retrouvée — pas 3 étoiles',
    'chef Erwan Ledru depuis septembre 2025',
  ]) {
    assert.ok(all.includes(txt), `correction manquante : ${txt}`);
  }
  // 14 fiches vérifiées le 22/12/2026 (10 courtes + 4 monographies)
  assert.equal((world.match(/verifiedAt: '2026-12-22'/g) ?? []).length, 10);
  assert.equal((chefs.match(/verifiedAt: '2026-12-22'/g) ?? []).length, 4);
  assert.ok((all.match(/checkedAt: '2026-12-22'/g) ?? []).length >= 20);
  // badges courts
  for (const badge of ['Bib Gourmand', 'Selected', 'Fermé en 2026', 'Fermée définitivement', 'Jamais étoilée retrouvée']) {
    assert.ok(all.includes(`distinctionLabel: '${badge}'`), `badge manquant : ${badge}`);
  }
  // aucune promotion : compteurs inchangés, fiches courtes toujours sans plat exposé
  const exposed = world.slice(world.indexOf('export const WORLD_CHEFS_DATA'));
  for (const banned of ['signatureRecipe', 'gallery', 'signatureDish']) {
    assert.ok(!exposed.includes(banned));
  }
  // présent trompeur retiré
  for (const stale of [
    'détient trois étoiles Michelin depuis 1981',
    'porte Le Chambard à Kaysersberg (Haut-Rhin) aux trois étoiles',
    'cuisine deux étoiles où la précision nippone',
    'Triplement étoilé depuis 2009 sans interruption',
    'conserve son étoile Michelin',
    'Couronné d’une étoile Michelin en 2024',
  ]) {
    assert.ok(!all.includes(stale), `présent périmé encore présent : ${stale}`);
  }
});

test('lot France 1.6.0 : Carro créé, Guibert et Le Calvez promus, sources datées', () => {
  for (const name of ['Nicolas Carro', 'Mathieu Guibert', 'Olivier Bellin', 'Jérémie Le Calvez']) {
    assert.ok(lotFrance2.includes(name), `${name} doit être dans le lot France 1.6.0`);
  }
  assert.equal((lotFrance2.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotFrance2.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lotFrance2.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 3);
  assert.equal((lotFrance2.match(/Illustration IA originale/g) ?? []).length, 3);
  const urls = lotFrance2.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 12, 'au moins 3 sources par fiche');
  assert.ok(!lotFrance2.includes("url: ''"));
  assert.equal((lotFrance2.match(/Reconstruction technique/g) ?? []).length, 4);
  assert.equal((lotFrance2.match(/dishTechniques: \[/g) ?? []).length, 4);
  for (const id of ['mathieu-guibert-anne-de-bretagne', 'jeremie-le-calvez-pomme-api', 'olivier-bellin-glazicks-plomodiern']) {
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
    assert.ok(lotFrance2.includes(id));
  }
  // honnêteté : attributions et absences dites
  assert.match(lotFrance2, /pas de signature unique officiel/i);
  assert.match(lotFrance2, /obtenues sous Philippe Vételé/);
  assert.match(lotFrance2, /signature » selon une critique de 2023/);
  assert.ok(!lotFrance2.includes('binchotan, rien') === false || lotFrance2.includes('on n’écrira pas binchotan'));
});

test('Carro : photo de Phil créditée, artichaut pas signature, EXIF supprimé', () => {
  assert.ok(lotFrance2.includes("illustrationLabel: 'Photo : Phil'"));
  assert.ok(lotFrance2.includes('Photo personnelle de Phil'));
  assert.match(lotFrance2, /Artichaut entier dressé, poisson grillé, fenouil et basilic pourpre/);
  assert.match(lotFrance2, /ce n’est pas le plat signature sourcé/);
  assert.ok(carroPhoto.includes('EXIF supprimé'));
  assert.ok(!/GPS|exif:/.test(carroPhoto.replace('EXIF supprimé', '')));
});

test('lot monde 1.6.1 : Quintessence, DiverXO, SingleThread, D.O.M. promus, sources datées', () => {
  for (const name of ['Shuzo Kishida', 'Dabiz Muñoz', 'Kyle Connaughton', 'Alex Atala']) {
    assert.ok(lotMonde2.includes(name), `${name} doit être dans le lot monde 1.6.1`);
  }
  assert.equal((lotMonde2.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotMonde2.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lotMonde2.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.equal((lotMonde2.match(/title: 'Illustration IA originale/g) ?? []).length, 4);
  const urls = lotMonde2.match(/url: 'https:\/\/[^']+'/g) ?? [];
  assert.ok(urls.length >= 12, 'au moins 3 sources par fiche');
  assert.ok(!lotMonde2.includes("url: ''"));
  assert.equal((lotMonde2.match(/Reconstruction technique/g) ?? []).length, 4);
  assert.equal((lotMonde2.match(/dishTechniques: \[/g) ?? []).length, 4);
  for (const id of ['shuzo-kishida-quintessence-tokyo', 'dabiz-munoz-diverxo', 'kyle-connaughton-singlethread', 'alex-atala-dom-sao-paulo']) {
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
    assert.ok(lotMonde2.includes(id));
  }
  // honnêteté : signatures template supprimées, absences et divergences dites
  for (const banned of ['Saint-Jacques Nacrée, Emulsion Safran', 'Langoustine Glacée au Mole', 'Couronne de Légumes de Sonoma', 'Langoustine Grillée au Tucupi']) {
    assert.ok(!lotMonde2.includes(banned) && !world.includes(banned), `signature gabarit encore présente : ${banned}`);
  }
  assert.match(lotMonde2, /signatures de la presse/);
  assert.match(lotMonde2, /Absence franche de signature/);
  assert.match(lotMonde2, /guide suspendu/);
  assert.match(lotMonde2, /jamais cru/);
  assert.match(lotMonde2, /La Finca a été abandonné/);
  assert.match(lotMonde2, /\+81 3 6277 0090/);
  assert.match(lotMonde2, /\+55 11 96918-9947/);
  assert.match(lotMonde2, /birthYear: 1976/);
});

test('lot France régions 1.7.0 : 4 créations sourcées, datées, illustration étiquetée', () => {
  for (const name of ['Marc Veyrat', 'Alexandre Gauthier', 'Fanny Rey', 'Nadia Sammut']) {
    assert.ok(lotRegions.includes(name), `${name} doit être dans le lot régions`);
  }
  assert.equal((lotRegions.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotRegions.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lotRegions.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.equal((lotRegions.match(/dishTechniques: \[/g) ?? []).length, 4);
  assert.ok((lotRegions.match(/origin: 'sourcée'/g) ?? []).length >= 8);
  assert.ok((lotRegions.match(/Reconstruction :/g) ?? []).length >= 4, 'chaque fiche étiquette ses paramètres reconstruits');
  // Veyrat : carrière datée, sans étoile actuelle, pas de température inventée en fait
  assert.match(lotRegions, /Sans étoile au guide France 2026/);
  assert.match(lotRegions, /Rural ouvert le 19\/12\/2026/);
  assert.match(lotRegions, /trois fois/);
  assert.match(lotRegions, /Température non documentée/);
  // Sammut : étoile maison 1995, pas de raccourci 2017
  assert.match(lotRegions, /Étoile de la maison depuis 1995/);
  assert.match(lotRegions, /100 % sans gluten/);
  // Gauthier : La Madelaine, pas Madeleine
  assert.ok(lotRegions.includes('La Madelaine-sous-Montreuil'));
  assert.ok(!lotRegions.includes('La Madeleine-sous-Montreuil'));
});

test('étoile verte historique datée partout (1.7.0)', () => {
  assert.match(types, /greenStarYear\?: number/);
  assert.ok(michelinStars.includes('Étoile Verte historique'));
  assert.ok(michelinStars.includes('18/05/2026'));
  assert.ok(searchBar.includes('Étoile Verte historique'));
  assert.ok(app.includes('Étoile Verte historique'));
  assert.ok(modal.includes('Étoile Verte historique'));
  assert.ok(!michelinStars.includes('Étoile Verte Michelin — Gastronomie Durable'));
  for (const src of [lot1, lotFrance, lotMonde2, lotRegions]) {
    assert.match(src, /greenStarYear: 20\d\d/);
  }
});

test('lot monde étoilé découverte 1.7.1 : 4 créations sourcées, datées, illustration étiquetée', () => {
  for (const name of ['Ana Roš', 'Garima Arora', 'Jeremy Chan', 'Sam Tran']) {
    assert.ok(lotMondeDecouverte.includes(name), `${name} doit être dans le lot monde découverte`);
  }
  assert.equal((lotMondeDecouverte.match(/ficheStatus: 'monographie'/g) ?? []).length, 4);
  assert.equal((lotMondeDecouverte.match(/verifiedAt: CHECKED/g) ?? []).length, 4);
  assert.equal((lotMondeDecouverte.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.ok((lotMondeDecouverte.match(/Illustration IA originale/g) ?? []).length >= 8);
  assert.equal((lotMondeDecouverte.match(/dishTechniques: \[/g) ?? []).length, 4);
  assert.ok((lotMondeDecouverte.match(/origin: 'sourcée'/g) ?? []).length >= 8);
  assert.ok((lotMondeDecouverte.match(/origin: 'reconstruction'/g) ?? []).length >= 4);
  assert.ok(!lotMondeDecouverte.includes("url: ''"), 'aucun lien de source vide');
  assert.ok(!lotMondeDecouverte.includes('guide.michelin.com'), 'aucune URL Michelin inventée');
  // Roš : seule 3 étoiles de Slovénie, entrée directe, promotion datée, verte historique
  assert.match(lotMondeDecouverte, /seule maison trois étoiles du pays/);
  assert.match(lotMondeDecouverte, /19 septembre 2023/);
  assert.match(lotMondeDecouverte, /Étoile Verte portée/);
  assert.match(lotMondeDecouverte, /Euphorest/);
  assert.match(lotMondeDecouverte, /\+386 5 389 4120/);
  // Arora : première femme indienne étoilée, convention guide, pas de température inventée
  assert.match(lotMondeDecouverte, /première femme indienne étoilée/);
  assert.match(lotMondeDecouverte, /guide Thaïlande 2027/);
  assert.match(lotMondeDecouverte, /convention annonce\/édition/);
  assert.match(lotMondeDecouverte, /présence au menu non garantie/);
  assert.match(lotMondeDecouverte, /aucun chiffre écrit sans source/);
  // Chan : étiquette refusée traitée franchement, paramètres publiés
  assert.match(lotMondeDecouverte, /refuse « restaurant africain/);
  assert.match(lotMondeDecouverte, /smoked jollof rice, confirmé par le 50 Best en 2026/);
  assert.match(lotMondeDecouverte, /plus de 280 °C/);
  assert.match(lotMondeDecouverte, /170 °C pendant 4 minutes/);
  assert.match(lotMondeDecouverte, /180 Strand/);
  // Tran : premiers étoilés Vietnam, contexte guide 2026, rien d'importé
  assert.match(lotMondeDecouverte, /quatre premiers restaurants étoilés du Vietnam/);
  assert.match(lotMondeDecouverte, /Young Chef Award 2023/);
  assert.match(lotMondeDecouverte, /11 maisons une étoile/);
  assert.match(lotMondeDecouverte, /aucun sous-vide ni koji importé/);
  // absences franches et garde-fou
  assert.ok((lotMondeDecouverte.match(/Absence franche/g) ?? []).length >= 2);
  assert.match(lotMondeDecouverte, /Garde-fou découvertes : 8\/15/);
});

test('lot monde hors Michelin 1.8.0 : 4 créations, 0 étoile, badge daté, distinctions séparées', () => {
  for (const id of ['pia-leon-kjolle-lima', 'rodolfo-guzman-borago-santiago', 'ben-shewry-attica-melbourne', 'kobus-van-der-merwe-wolfgat-paternoster']) {
    assert.ok(lotHorsMichelin.includes(`id: '${id}'`), id);
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
  }
  assert.equal((lotHorsMichelin.match(/stars: 0,/g) ?? []).length, 4);
  assert.equal((lotHorsMichelin.match(/guideStatus: 'hors-guide'/g) ?? []).length, 3);
  assert.equal((lotHorsMichelin.match(/guideStatus: 'hors-perimetre'/g) ?? []).length, 1);
  assert.equal((lotHorsMichelin.match(/distinctions: \[/g) ?? []).length, 4);
  assert.equal((lotHorsMichelin.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 4);
  assert.ok((lotHorsMichelin.match(/checkedAt: CHECKED/g) ?? []).length >= 8);
  // Badge Shewry corrigé, jamais « non sélectionné » comme statut.
  assert.ok(lotHorsMichelin.includes('Hors périmètre Michelin — sélection australienne limitée à South Australia au 22/12/2026'));
  assert.ok(lotHorsMichelin.includes('jamais « non sélectionné »'));
  // Faux Bib Gourmand écarté, Eat Out jamais Michelin.
  assert.ok(lotHorsMichelin.includes('faux « Bib Gourmand 2026 » circule : écarté, pas repris'));
  assert.ok((lotHorsMichelin.match(/Eat Out, pas Michelin/g) ?? []).length >= 3);
  // Divergences et absences franches affichées.
  for (const frag of ['2009 ou 2010 selon les sources', 'Absence franche de plat unique', 'Absence de plat unique revendiquée', 'pas fondée par lui', 'Aucun téléphone publié', 'Garde-fou découvertes : 12/15']) {
    assert.ok(lotHorsMichelin.includes(frag), frag);
  }
  // Contacts vérifiés/datés 22/12/2026.
  for (const frag of ['Av. Pedro de Osma 301', '+51 1 242 8575', 'Av. San José María Escrivá de Balaguer 5970', '+56 22 953 8893', '74 Glen Eira Road', '+61 3 9530 0111', '10 Sampson Street', 'diewolfgat@gmail.com']) {
    assert.ok(lotHorsMichelin.includes(frag), frag);
  }
  // Filtre « Hors Michelin » et badge à la place des étoiles.
  assert.ok(searchBarHors.includes('Hors Michelin'));
  assert.match(app, /selectedHorsMichelin && !chef\.guideStatus/);
  assert.match(card, /chef\.guideBadge \?\? chef\.distinctionLabel/);
  assert.match(types, /guideStatus\?: GuideStatus/);
  assert.match(types, /distinctions\?: DatedDistinction\[\]/);
});

test('lot Liban 1.8.1 : Geaam 1 étoile, Beyrouth hors guide, garde-fou 15/15', () => {
  for (const id of ['alan-geaam-paris', 'tarek-alameddine-beihouse-beyrouth', 'yasmina-hayek-em-sherif-beyrouth']) {
    assert.ok(lotLiban.includes(`id: '${id}'`), id);
    assert.ok(!world.includes(id), `${id} ne doit plus être à compléter`);
  }
  assert.equal((lotLiban.match(/^ {4}stars: 1,/gm) ?? []).length, 1); // étoile actuelle, hors historique
  assert.equal((lotLiban.match(/^ {4}stars: 0,/gm) ?? []).length, 2); // étoiles actuelles, hors historique
  assert.equal((lotLiban.match(/guideStatus: 'hors-guide'/g) ?? []).length, 2);
  assert.equal((lotLiban.match(/illustrationLabel: 'Illustration'/g) ?? []).length, 3);
  for (const frag of ['perdue au guide 2024', 'Né à Monrovia', 'seul étoilé d’origine libanaise en France à ce jour', 'aucune sélection restaurants Michelin au Liban', 'prix spécial, pas une étoile', 'Mireille Hayek', 'Garde-fou découvertes : 15/15', '19 rue Lauriston', 'Pasteur Street', 'Damascus Street']) {
    assert.ok(lotLiban.includes(frag), frag);
  }
});
