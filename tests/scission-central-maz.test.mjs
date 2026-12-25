import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const chefs = read('../src/data/chefs.ts');
const world = read('../src/data/worldRestaurants.ts');
const contactMeta = read('../src/data/contactMeta.ts');
const chefContactMeta = read('../src/data/chefContactMeta.ts');
const readme = read('../README.md');

const ALL_SOURCES = [
  chefs,
  read('../src/data/lot1Monographies.ts'),
  read('../src/data/lot2Monographies.ts'),
  read('../src/data/lotFranceMonographies.ts'),
  read('../src/data/lotMondeMonographies.ts'),
  read('../src/data/lotFrance2Monographies.ts'),
  read('../src/data/lotMonde2Monographies.ts'),
  read('../src/data/lotRegionsMonographies.ts'),
  read('../src/data/lotMondeDecouverteMonographies.ts'),
  read('../src/data/lotHorsMichelinMonographies.ts'),
  read('../src/data/lotLibanMonographies.ts'),
  world,
];

const blockById = (src, id) => {
  const marker = `    id: '${id}',`;
  const start = src.indexOf(marker);
  assert.notEqual(start, -1, `fiche introuvable : ${id}`);
  const rest = src.slice(start + marker.length);
  const nextRel = rest.search(/\r?\n {4}id: '|\r?\n\];/);
  return nextRel === -1 ? src.slice(start) : src.slice(start, start + marker.length + nextRel);
};

const contactLineById = (id) => {
  const m = contactMeta.match(new RegExp(`^ {2}'${id}': .*$`, 'm'));
  assert.ok(m, `entrée contactMeta introuvable : ${id}`);
  return m[0];
};

test('scission Central (Lima) / Maz (Tokyo) : Central à 0 étoile Hors Michelin sans lien Michelin Tokyo (audit point 5)', () => {
  const central = blockById(chefs, 'virgilio-martinez');
  assert.match(central, /^ {4}restaurant: 'Central',/m);
  assert.match(central, /^ {4}restaurantAddress: 'Av\. Pedro de Osma 301, Barranco, Lima',/m);
  assert.match(central, /^ {4}stars: 0,/m);
  assert.match(central, /^ {4}guideStatus: 'hors-guide',/m);
  assert.match(central, /^ {4}distinctionLabel: 'Hors Michelin',/m);
  assert.match(central, /Maz/);

  const limaContact = chefContactMeta.slice(chefContactMeta.indexOf("'virgilio-martinez'"));
  assert.ok(limaContact.includes('+51 1 242 8515'));
  assert.ok(limaContact.includes('https://centralrestaurante.com.pe'));

  const centralMeta = contactLineById('virgilio-martinez');
  assert.match(centralMeta, /michelinUrls: \[\]/);
  assert.ok(!centralMeta.includes('tokyo-region/tokyo/restaurant/maz'));
});

test('scission Central / Maz : fiche courte Maz Tokyo à 2 étoiles avec lien Michelin déplacé et sources 2026-12-25', () => {
  const maz = blockById(world, 'santiago-fernandez-maz-tokyo');
  assert.match(maz, /^ {4}name: 'Santiago Fernández',/m);
  assert.match(maz, /^ {4}restaurant: 'Maz',/m);
  assert.match(maz, /^ {4}stars: 2,/m);
  assert.match(maz, /^ {4}starYear: 2024,/m);
  assert.match(maz, /Chiyoda/);
  assert.match(maz, /1er juillet 2022/);
  assert.match(maz, /Virgilio Martínez et Pía León/);
  assert.match(maz, /Santiago Fernández/);
  assert.match(maz, /^ {4}verifiedAt: '2026-12-25',/m);
  assert.ok(maz.includes('https://www.tokyoupdates.metro.tokyo.lg.jp/en/post-1324/'));
  assert.ok(maz.includes('https://maztokyo.jp/570/?lang=en'));
  assert.match(maz, /^ {4}signatureDish: '',/m);
  assert.match(maz, /^ {4}dishSubtitle: '',/m);
  assert.match(maz, /^ {4}winePairing: '',/m);

  const mazUrl = 'https://guide.michelin.com/en/tokyo-region/tokyo/restaurant/maz';
  const mazMeta = contactLineById('santiago-fernandez-maz-tokyo');
  assert.ok(mazMeta.includes(mazUrl));
  assert.equal(
    (contactMeta.match(/https:\/\/guide\.michelin\.com\/en\/tokyo-region\/tokyo\/restaurant\/maz/g) ?? []).length,
    1,
    'le lien Michelin de Maz doit être déplacé et jamais dupliqué',
  );
});

test('scission Central / Maz : compteurs 65 · 62 · 127 et total d’étoiles recalculé aligné au README', () => {
  const seen = new Set();
  let totalStars = 0;
  for (const src of ALL_SOURCES) {
    for (const block of src.split(/(?=^ {4}id: ')/gm).slice(1)) {
      const id = block.match(/^ {4}id: '([^']+)'/)?.[1];
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const starsMatch = block.match(/^ {4}stars: (\d),/m);
      assert.ok(starsMatch, `stars manquant pour ${id}`);
      totalStars += Number(starsMatch[1]);
    }
  }
  assert.equal(seen.size, 127);
  const announced = readme.match(/\*\*(\d+) étoiles actuelles\*\*/);
  assert.ok(announced, 'total d’étoiles actuelles manquant dans README.md');
  assert.equal(totalStars, Number(announced[1]));
  assert.equal(totalStars, 257);
  assert.ok(readme.includes('**65 monographies** et **62 fiches courtes « À compléter »** (127 chefs, **257 étoiles actuelles**)'));
});
