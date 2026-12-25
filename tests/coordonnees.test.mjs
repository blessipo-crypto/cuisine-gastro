import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const meta = read('../src/data/contactMeta.ts');
const actions = read('../src/components/ContactActions.tsx');
const modal = read('../src/components/ChefMonographModal.tsx');
const card = read('../src/components/ChefCard.tsx');
const directory = read('../src/components/WorldDirectoryTable.tsx');
const world = read('../src/data/worldRestaurants.ts');
const chefs = read('../src/data/chefs.ts');
const contactMeta = read('../src/data/chefContactMeta.ts');
const lotFrance2 = read('../src/data/lotFrance2Monographies.ts');
const types = read('../src/types/chef.ts');

const entries = [...meta.matchAll(/^ {2}'([^']+)': \{ contactStatus: '([^']+)', michelinUrls: \[([^\]]*)\](.*)\},$/gm)];

test('coordonnées : modèle explicite, 127 fiches couvertes (scission Central / Maz)', () => {
  assert.match(types, /contactStatus\?: ContactStatus/);
  assert.match(types, /michelinUrls\?: string\[\]/);
  assert.match(types, /contactVerifiedAt\?: string/);
  assert.match(types, /contactAbsence\?:/);
  assert.equal(entries.length, 127);
  assert.equal(new Set(entries.map((e) => e[1])).size, 127);
});

test('URL Michelin ou absence datée, jamais un blanc', () => {
  const withUrls = entries.filter((e) => e[3].includes('guide.michelin.com'));
  const without = entries.filter((e) => !e[3].includes('guide.michelin.com'));
  assert.equal(withUrls.length, 102);
  assert.equal((meta.match(/https:\/\/guide\.michelin\.com\//g) ?? []).length, 104);
  assert.equal(without.length, 25);
  for (const e of without) {
    assert.match(e[4], /michelin: '(Pas de fiche Michelin actuelle|Pas de fiche Michelin —|Lien Michelin non récupéré)/, e[1]);
    assert.match(e[4], /22\/12\/2026/, e[1]);
  }
});

test('statuts de contact : fermées, historique, sans établissement nommés', () => {
  const byStatus = (s) => entries.filter((e) => e[2] === s).map((e) => e[1]);
  assert.deepEqual(byStatus('ferme').sort(), [
    'christophe-hay-andree-rosier',
    'laurent-petit-julien-machet-annecy-courchevel',
    'olivier-bellin-glazicks-plomodiern',
    'sven-elverfeld-aqua-wolfsburg',
  ].sort());
  assert.deepEqual(byStatus('historique').sort(), ['marc-veyrat-megeve', 'nicolas-le-tirrand-ville-blanche-rospez'].sort());
  assert.deepEqual(byStatus('sans-etablissement'), ['edouard-loubet-capelongue-grizzly']);
  assert.equal(byStatus('actif').length, 120); // 127 fiches - 4 fermées - 2 historique - 1 sans établissement
});

test('aucune fermée/historique avec tel: cliquable, rangée partagée partout', () => {
  // Le tel: n'existe que derrière le garde contactStatus actif.
  assert.match(actions, /actif && chef\.phone/);
  assert.match(card, /chef\.contactStatus === 'actif'/);
  assert.ok((directory.match(/chef\.contactStatus === 'actif'/g) ?? []).length >= 2);
  assert.ok(!modal.includes('tel:'), 'la fiche passe par ContactActions');
  assert.equal((modal.match(/<ContactActions chef=\{chef\} \/>/g) ?? []).length, 2);
  for (const label of ['Site officiel de la maison', 'Site de la maison', 'Dernier site connu', 'Appeler', 'Itinéraire', 'Fiche Michelin']) {
    assert.ok(actions.includes(label), label);
  }
  assert.match(actions, /google\.com\/maps\/search\/\?api=1&query=/);
  assert.match(actions, /min-h-\[48px\]/);
});

test('absences franches et coordonnées non revérifiées dites', () => {
  for (const phrase of [
    'Pas de site officiel trouvé',
    'Pas de fiche Michelin actuelle',
    'Coordonnées non revérifiées',
    'Coordonnées vérifiées le',
    'Sans établissement étoilé actuellement',
    'Dernier téléphone connu, non cliquable',
  ]) {
    assert.ok(actions.includes(phrase) || meta.includes(phrase), phrase);
  }
  // 75 fiches aux coordonnées vérifiées/datées (72 en 1.8.0 + 3 du lot
  // Liban 1.8.1), restantes dites non revérifiées.
  assert.equal((meta.match(/contactVerifiedAt: '2026-12-22'/g) ?? []).length, 75);
});

test('Bellin aligné : 0 étoile actuelle, badge fermé, monographie 1.6.0', () => {
  const bellin = lotFrance2.slice(lotFrance2.indexOf("id: 'olivier-bellin-glazicks-plomodiern'"));
  assert.match(bellin.slice(0, 1200), /stars: 0,/);
  assert.match(bellin, /distinctionLabel: 'Fermé en 2026'/);
  assert.ok(!world.includes('olivier-bellin-glazicks-plomodiern'));
});

test('contacts cœur 1.5.4 : 26 monographies d’origine vérifiées, corrections sourcées', () => {
  const core = entries.slice(0, 26);
  assert.equal(core.length, 26);
  for (const e of core) assert.match(e[4], /contactVerifiedAt: '2026-12-22'/, e[1]);
  // Corrections 22/12/2026 (sites des maisons).
  for (const frag of [
    'https://www.leseydins.com', '+33 6 33 63 81 24',
    '+33 1 79 35 50 11', 'Plage de la Bouillabaisse, 83990 Saint-Tropez', '+33 4 94 55 91 00',
    'https://www.alexandre-mazzia.com', 'https://www.lesmaisonsmarcon.fr',
    '18 chemin de Brard, Larsiallas', 'https://www.pierregagnaire-lerestaurant.com',
    'Londres W11 2PN', 'https://kikunoi.jp/en', '7F Tokyo Midtown Hibiya',
    'Obergass 15, 7414 Fürstenau', '+33 1 44 95 16 00',
    '2420 chemin du Four, 84480 Bonnieux',
  ]) {
    assert.ok(chefs.includes(frag) || contactMeta.includes(frag), frag);
  }
  // Anciennes valeurs fausses parties.
  for (const gone of ['lemasleseydins.com', 'alexandremazzia.com', 'regismarcon.fr',
    'kikunoi.jp/english', 'Schlossgass 77', 'Chemin de Bon Secours', '+33 1 40 28 00 00']) {
    assert.ok(!chefs.includes(gone) && !contactMeta.includes(gone), gone);
  }
  // Statuts verrouillés, datés.
  for (const frag of ['signe le Goûter pâtissier', 'Erwan Ledru',
    'jamais étoilé', 'Santiago Fernández', 'Dame de Pic Paris fermée en 2026',
    'Lausanne annoncée jusqu’au 31/12/2026', 'avec Juan Mari Arzak',
    'co-direction avec Marcel Skibba', 'Paul Marcon a rejoint']) {
    assert.ok(chefs.includes(frag), frag);
  }
  const martinez = chefs.slice(chefs.indexOf("id: 'virgilio-martinez'"));
  assert.match(martinez.slice(0, 400), /stars: 0,/);
  const bacquie = chefs.slice(chefs.indexOf("id: 'christophe-bacquie'"));
  assert.match(bacquie.slice(0, 400), /stars: 2,/);
});

const chefBlockById = (id) => {
  const marker = `    id: '${id}',`;
  const start = chefs.indexOf(marker);
  assert.notEqual(start, -1, `fiche introuvable : ${id}`);
  const rest = chefs.slice(start + marker.length);
  const nextRel = rest.search(/\r?\n {4}id: '|\r?\n\];/);
  return nextRel === -1 ? chefs.slice(start) : chefs.slice(start, start + marker.length + nextRel);
};

test('co-directions rattachées à la bonne fiche par identifiant (audit point 1)', () => {
  const caminada = chefBlockById('andreas-caminada');
  const renaut = chefBlockById('emmanuel-renaut');
  const arzak = chefBlockById('elena-arzak');
  const smyth = chefBlockById('clare-smyth');

  assert.ok(caminada.includes("role: 'Chef 3 Étoiles Michelin — co-direction avec Marcel Skibba',"));
  assert.ok(!renaut.includes('Marcel Skibba'), 'Marcel Skibba ne doit pas figurer dans la fiche emmanuel-renaut');
  assert.ok(renaut.includes("role: 'Chef 3 Étoiles Michelin',"));

  assert.ok(arzak.includes("role: 'Co-cheffe 3 Étoiles Michelin avec Juan Mari Arzak',"));
  assert.ok(!smyth.includes('Juan Mari Arzak'), 'Juan Mari Arzak ne doit pas figurer dans la fiche clare-smyth');
  assert.ok(smyth.includes("role: 'Cheffe 3 Étoiles Michelin',"));

  const allIds = [...chefs.matchAll(/^ {4}id: '([^']+)',/gm)].map((m) => m[1]);
  assert.deepEqual(
    allIds.filter((id) => chefBlockById(id).includes('Marcel Skibba')),
    ['andreas-caminada'],
  );
  assert.deepEqual(
    allIds.filter((id) => chefBlockById(id).includes('Juan Mari Arzak')),
    ['elena-arzak'],
  );
});

test('hors Michelin 1.8.0 : michelinUrls vides, absence datée, téléphone Wolfgat absent dit', () => {
  for (const id of ['pia-leon-kjolle-lima', 'rodolfo-guzman-borago-santiago', 'ben-shewry-attica-melbourne', 'kobus-van-der-merwe-wolfgat-paternoster']) {
    const e = entries.find((x) => x[1] === id);
    assert.ok(e, id);
    assert.equal(e[3].trim(), '', `${id} : michelinUrls doit rester []`);
    assert.match(e[4], /contactVerifiedAt: '2026-12-22'/, id);
    assert.match(e[4], /22\/12\/2026/, id);
  }
  assert.ok(meta.includes('Aucun téléphone publié — absence dite, contact par diewolfgat@gmail.com'));
  assert.ok(meta.includes('sélection australienne limitée à South Australia'));
});

test('Liban 1.8.1 : michelinUrls vides, absences datées dites', () => {
  for (const id of ['alan-geaam-paris', 'tarek-alameddine-beihouse-beyrouth', 'yasmina-hayek-em-sherif-beyrouth']) {
    const e = entries.find((x) => x[1] === id);
    assert.ok(e, id);
    assert.equal(e[3].trim(), '', `${id} : michelinUrls doit rester []`);
    assert.match(e[4], /contactVerifiedAt: '2026-12-22'/, id);
    assert.match(e[4], /22\/12\/2026/, id);
  }
  assert.ok(meta.includes('aucune sélection restaurants Michelin au Liban'));
});
