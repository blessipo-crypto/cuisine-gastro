import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');
const regionsSrc = read('../src/data/regions.ts');

const DATA_FILES = [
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
  '../src/data/worldRestaurants.ts',
];

const parseRegionsModule = (src) => {
  const frPart = src.slice(
    src.indexOf('export const FRANCE_REGION_DEFINITIONS'),
    src.indexOf('export const WORLD_REGION_DEFINITIONS'),
  );
  const worldPart = src.slice(
    src.indexOf('export const WORLD_REGION_DEFINITIONS'),
    src.indexOf('const FRENCH_DEPT_TO_REGION'),
  );
  const deptPart = src.slice(
    src.indexOf('const FRENCH_DEPT_TO_REGION'),
    src.indexOf('export function resolveChefRegion'),
  );
  const switchPart = src.slice(src.indexOf('switch (chef.country)'));

  const franceRegions = new Map();
  for (const block of frPart.split(/(?=^ {2}\{)/gm).slice(1)) {
    const name = block.match(/^ {4}name: '([^']+)',/m)?.[1];
    if (!name) continue;
    const depts = new Set([...block.matchAll(/\{ code: '([^']+)',/g)].map((m) => m[1]));
    franceRegions.set(name, depts);
  }

  const worldRegions = new Set([...worldPart.matchAll(/name: '([^']+)',/g)].map((m) => m[1]));
  const allMapRegions = new Set([...franceRegions.keys(), ...worldRegions]);

  const frenchDeptToRegion = {};
  for (const m of deptPart.matchAll(/(?:'([^']+)'|(\w+)): '([^']+)'/g)) {
    frenchDeptToRegion[m[1] || m[2]] = m[3];
  }

  const countryToRegion = {};
  let pending = [];
  for (const line of switchPart.split(/\r?\n/)) {
    const c = line.match(/case '([^']+)':/);
    if (c) pending.push(c[1]);
    const r = line.match(/return '([^']+)';/);
    if (r && pending.length > 0) {
      for (const country of pending) countryToRegion[country] = r[1];
      pending = [];
    }
  }

  const resolveChefRegion = (chef) => {
    if (chef.region) return chef.region;
    if (chef.zone === 'France') {
      return frenchDeptToRegion[chef.departmentCode] ?? 'Autres Régions de France';
    }
    return countryToRegion[chef.country] ?? chef.country;
  };

  return { franceRegions, worldRegions, allMapRegions, resolveChefRegion };
};

const loadAllChefs = () => {
  const seen = new Set();
  const list = [];
  for (const rel of DATA_FILES) {
    const src = read(rel);
    for (const block of src.split(/(?=^ {4}id: ')/gm).slice(1)) {
      const id = block.match(/^ {4}id: '([^']+)'/)?.[1];
      if (!id || seen.has(id)) continue;
      seen.add(id);
      list.push({
        id,
        zone: block.match(/^ {4}zone: '([^']+)'/m)?.[1] ?? '',
        country: block.match(/^ {4}country: '([^']+)'/m)?.[1] ?? '',
        departmentCode: block.match(/^ {4}departmentCode: '([^']+)'/m)?.[1] ?? '',
        region: block.match(/^ {4}region: '([^']+)'/m)?.[1] ?? '',
      });
    }
  }
  return list;
};

const { franceRegions, allMapRegions, resolveChefRegion } = parseRegionsModule(regionsSrc);
const allChefs = loadAllChefs();

test('Carte & Régions : 100 % des 127 fiches rattachées à une région de la carte (audit point 3)', () => {
  assert.equal(allChefs.length, 127);

  const orphans = [];
  const missingFranceDepts = [];

  for (const chef of allChefs) {
    const resolved = resolveChefRegion(chef);
    if (!allMapRegions.has(resolved)) {
      orphans.push(`${chef.id} (zone=${chef.zone}, country=${chef.country}, dept=${chef.departmentCode} -> ${resolved})`);
      continue;
    }
    if (franceRegions.has(resolved) && !franceRegions.get(resolved).has(chef.departmentCode)) {
      missingFranceDepts.push(`${chef.id} (dept=${chef.departmentCode} absent de ${resolved})`);
    }
  }

  assert.deepEqual(
    orphans,
    [],
    `Fiches orphelines hors Carte & Régions : ${orphans.join(', ')}`,
  );
  assert.deepEqual(
    missingFranceDepts,
    [],
    `Départements absents des sous-filtres France & Monaco : ${missingFranceDepts.join(', ')}`,
  );
});

test('Carte & Régions : les 6 fiches corrigées du point 3 sont bien rattachées', () => {
  const byId = new Map(allChefs.map((c) => [c.id, c]));

  const expected = [
    ['christophe-bacquie', 'Provence-Alpes-Côte d’Azur & Monaco', '84'],
    ['nadia-sammut-feniere-cadenet', 'Provence-Alpes-Côte d’Azur & Monaco', '84'],
    ['alexandre-gauthier-grenouillere', 'Hauts-de-France', '62'],
    ['alain-ducasse-louis-xv', 'Provence-Alpes-Côte d’Azur & Monaco', 'MC'],
    ['umberto-bombana-hong-kong', 'Asie de l’Est', null],
    ['hideaki-sato-ta-vie-hong-kong', 'Asie de l’Est', null],
  ];

  for (const [id, expectedRegion, expectedFranceDept] of expected) {
    const chef = byId.get(id);
    assert.ok(chef, `fiche introuvable : ${id}`);
    assert.equal(resolveChefRegion(chef), expectedRegion, `mauvaise région pour ${id}`);
    assert.ok(allMapRegions.has(expectedRegion), `région absente de la carte : ${expectedRegion}`);
    if (expectedFranceDept) {
      assert.ok(
        franceRegions.get(expectedRegion)?.has(expectedFranceDept),
        `département ${expectedFranceDept} absent de ${expectedRegion} pour ${id}`,
      );
    }
  }

  assert.equal(byId.get('umberto-bombana-hong-kong')?.country, 'Chine (RAS Hong Kong)');
  assert.equal(byId.get('hideaki-sato-ta-vie-hong-kong')?.country, 'Chine (RAS Hong Kong)');
});
