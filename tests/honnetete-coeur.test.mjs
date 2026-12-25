import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const chefsSrc = read('../src/data/chefs.ts');
const techSrc = read('../src/data/chefTechnicalMeta.ts');

const MONOGRAPH_FILES = [
  '../src/data/chefs.ts',
  '../src/data/lot1Monographies.ts',
  '../src/data/lot2Monographies.ts',
  '../src/data/lotFranceMonographies.ts',
  '../src/data/lotMondeMonographies.ts',
  '../src/data/lotFrance2Monographies.ts',
  '../src/data/lotMonde2Monographies.ts',
  '../src/data/lotRegionsMonographies.ts',
  '../src/data/lotMondeDecouverteMonographies.ts',
  '../src/data/lotHorsMichelinMonographies.ts',
  '../src/data/lotLibanMonographies.ts',
];

const parseRawCoreBlocks = () => {
  const raw = chefsSrc.slice(
    chefsSrc.indexOf('const RAW_CHEFS_DATA'),
    chefsSrc.indexOf('export const CHEFS_DATA'),
  );
  return raw.split(/(?=^ {4}id: ')/gm).slice(1).map((block) => {
    const id = block.match(/^ {4}id: '([^']+)'/)?.[1];
    const illustrationLabel = block.match(/^ {4}illustrationLabel: '([^']+)',/m)?.[1] ?? null;
    const subtitle = block.match(/^ {6}subtitle: '([^']+)',/m)?.[1] ?? '';
    const story = block.match(/^ {6}story: '([^']+)',/m)?.[1] ?? '';
    const galPart = block.slice(block.indexOf('gallery: ['));
    const gallery = [
      ...galPart.matchAll(
        /url: (ASSETS\.\w+),\r?\n {10}title: '([^']+)',\r?\n {10}caption: '([^']+)',\r?\n {10}angle: '([^']+)',\r?\n {10}focalNote: '([^']+)',/g,
      ),
    ].map((m) => ({
      url: m[1],
      title: m[2],
      caption: m[3],
      angle: m[4],
      focalNote: m[5],
    }));
    return { id, illustrationLabel, subtitle, story, gallery };
  });
};

test('chaque monographie (65/65) porte une étiquette Illustration ou un crédit photo explicite (audit point 4)', () => {
  const seen = new Set();
  const missing = [];
  for (const rel of MONOGRAPH_FILES) {
    const src = read(rel);
    const body = rel.endsWith('chefs.ts') ? src.slice(0, src.indexOf('export const CHEFS_DATA')) : src;
    for (const block of body.split(/(?=^ {4}id: ')/gm).slice(1)) {
      const id = block.match(/^ {4}id: '([^']+)'/)?.[1];
      if (!id || seen.has(id)) continue;
      seen.add(id);
      const label = block.match(/^ {4}illustrationLabel: '([^']+)',/m)?.[1];
      if (!label || !/^(Illustration|Photo : Phil)$/.test(label)) {
        missing.push(`${id} (${label ?? 'absent'})`);
      }
    }
  }
  assert.equal(seen.size, 65);
  assert.deepEqual(missing, [], `Monographies sans étiquette image explicite : ${missing.join(', ')}`);
});

test('aucune légende n’attribue un visuel partagé comme plat ou lieu d’un chef précis (26 fiches d’origine)', () => {
  const core = parseRawCoreBlocks();
  assert.equal(core.length, 26);

  const byAsset = new Map();
  for (const chef of core) {
    assert.equal(chef.gallery.length, 4, `4 visuels attendus pour ${chef.id}`);
    for (const item of chef.gallery) {
      if (!byAsset.has(item.url)) byAsset.set(item.url, []);
      byAsset.get(item.url).push({ chefId: chef.id, ...item });
    }
  }

  const sharedEntries = [...byAsset.entries()].filter(([, uses]) => uses.length > 1);
  assert.ok(sharedEntries.length >= 7, 'les 7 visuels partagés doivent être contrôlés');

  const forbiddenLocalTerms =
    /Valence|Varenne|Pont-Neuf|Menton|Megève|Bonnieux|Biarritz|Aubrac|George V|Balzac|Modène|Copenhague|Gérone|Notting Hill|Kyoto|Hibiya|Saint-Sébastien|Manhattan|Sonoma|Fillmore|Schauenstein|San Régis|Barranco|Mater Iniciativa|Gargouillou|signature/i;

  for (const [asset, uses] of sharedEntries) {
    const titles = new Set(uses.map((u) => u.title));
    const captions = new Set(uses.map((u) => u.caption));
    assert.equal(titles.size, 1, `${asset} : un visuel partagé doit garder un titre générique unique`);
    assert.equal(captions.size, 1, `${asset} : un visuel partagé doit garder une légende générique unique`);
    for (const u of uses) {
      assert.match(u.title, /^Illustration générique — /, `${u.chefId} (${asset}) : titre non générique`);
      assert.match(u.caption, /Illustration générique partagée entre plusieurs fiches/, `${u.chefId} (${asset})`);
      assert.equal(u.angle, 'Illustration générique', `${u.chefId} (${asset})`);
      assert.ok(!forbiddenLocalTerms.test(`${u.title} ${u.caption}`), `${u.chefId} (${asset}) : attribution locale`);
    }
  }
});

test('aucune métadonnée photo fabriquée ne subsiste sur les 26 fiches d’origine', () => {
  const core = parseRawCoreBlocks();
  const fakePhotoMeta = /50mm|35mm|85mm|Leica|F\/\d|Macro|Grand angle|Documentaire|Studio|Architecture|Fig\.\s*\d/i;
  const fakeTextMeta = /50mm|35mm|85mm|Leica|F\/\d|Fig\.\s*\d/i;

  for (const chef of core) {
    assert.equal(chef.illustrationLabel, 'Illustration', chef.id);
    for (const item of chef.gallery) {
      assert.equal(item.focalNote, 'Illustration, pas une photographie', `${chef.id} (${item.url})`);
      assert.match(item.angle, /^Illustration( générique)?$/, `${chef.id} (${item.url})`);
      assert.match(item.title, /^Illustration/, `${chef.id} (${item.url})`);
      assert.ok(
        !fakePhotoMeta.test(`${item.angle} ${item.focalNote}`) &&
          !fakeTextMeta.test(`${item.title} ${item.caption}`),
        `${chef.id} (${item.url}) : métadonnée photo fabriquée détectée`,
      );
    }
  }
});

test('recettes et fiches techniques des 26 fiches d’origine marquées comme reconstructions non sourcées', () => {
  const core = parseRawCoreBlocks();
  for (const chef of core) {
    assert.match(chef.subtitle, /^Reconstruction technique \(non sourcée\) — /, `${chef.id} : subtitle`);
    assert.match(chef.story, /Reconstruction de travail non sourcée/, `${chef.id} : story`);
  }

  const techYields = [...techSrc.matchAll(/^ {6}yieldLabel: '([^']+)',$/gm)].map((m) => m[1]);
  assert.equal(techYields.length, 26);
  for (const label of techYields) {
    assert.match(label, /reconstruction de travail non sourcée/i, label);
  }
});
