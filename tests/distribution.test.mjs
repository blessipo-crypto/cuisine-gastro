import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const gradle = readFileSync(new URL('../android/app/build.gradle', import.meta.url), 'utf8');
const gitignore = readFileSync(new URL('../.gitignore', import.meta.url), 'utf8');
const bouton = readFileSync(new URL('../src/components/PWAInstallButton.tsx', import.meta.url), 'utf8');

test('signature release lue depuis l\'environnement, aucun secret en dur', () => {
  assert.match(gradle, /signingConfigs/);
  assert.match(gradle, /System\.getenv\("ANDROID_KEYSTORE_PATH"\)/);
  assert.doesNotMatch(gradle, /storePassword\s+["'][^"']+["']/);
});

test('keystore jamais versionné', () => {
  assert.match(gitignore, /\*\.keystore/);
  assert.match(gitignore, /\*\.jks/);
});

test('bouton téléchargement vers les Releases, plus public/downloads', () => {
  assert.match(bouton, /releases\/latest/);
  assert.doesNotMatch(bouton, /\/downloads\//);
  assert.equal(existsSync(new URL('../public/downloads', import.meta.url)), false);
});

test('scripts de publication présents', () => {
  assert.ok(existsSync(new URL('../scripts/Publier-DesEtoiles.ps1', import.meta.url)));
  assert.ok(existsSync(new URL('../scripts/Creer-Keystore-DesEtoiles.ps1', import.meta.url)));
});

test('scripts PowerShell 100 % ASCII (PowerShell 5.1 sans BOM)', () => {
  for (const nom of ['Creer-Keystore-DesEtoiles.ps1', 'Publier-DesEtoiles.ps1']) {
    const octets = readFileSync(new URL(`../scripts/${nom}`, import.meta.url));
    assert.ok(octets.every((o) => o < 128), `${nom} contient un octet non ASCII`);
  }
});

test('Publier attend le run du tag et la Release, depuis la racine', () => {
  const publier = readFileSync(new URL('../scripts/Publier-DesEtoiles.ps1', import.meta.url), 'utf8');
  assert.match(publier, /Split-Path -Parent \$PSScriptRoot/);
  assert.match(publier, /gh run list/);
  assert.match(publier, /headBranch -eq \$Tag/);
  assert.match(publier, /gh run watch \$RunId/);
  assert.match(publier, /gh release view \$Tag/);
  assert.doesNotMatch(publier, /gh run watch --repo/);
});

test('workflow documenté : chmod +x gradlew avant Gradle (exit 126)', () => {
  const doc = readFileSync(new URL('../docs/distribution.md', import.meta.url), 'utf8');
  assert.match(doc, /chmod \+x \.\/gradlew/);
  assert.ok(doc.indexOf('chmod +x ./gradlew') < doc.indexOf('./gradlew assembleRelease'));
});

test('ecran noir APK : base relative, SW web uniquement, intro non bloquante', () => {
  const vite = readFileSync(new URL('../vite.config.ts', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8');
  const intro = readFileSync(new URL('../src/components/IntroOverlay.tsx', import.meta.url), 'utf8');
  assert.match(vite, /base: '\.\/'/);
  assert.match(main, /isNativePlatform/);
  assert.match(main, /unregister/);
  assert.match(intro, /setTimeout\(\(\) => setFinished\(true\), 9000\)/);
  assert.match(intro, /onError=/);
});

test('nom artefacts et icone Direction B', () => {
  assert.match(gradle, /archivesName\.set\("Des-etoiles-a-l-assiette"\)/);
  const fg = readFileSync(new URL('../android/app/src/main/res/drawable-v24/ic_launcher_foreground.xml', import.meta.url), 'utf8');
  assert.match(fg, /Direction B/);
  assert.match(fg, /#F0DFA8/);
  const bg = readFileSync(new URL('../android/app/src/main/res/values/ic_launcher_background.xml', import.meta.url), 'utf8');
  assert.match(bg, /#0B0B0D/);
  const strings = readFileSync(new URL('../android/app/src/main/res/values/strings.xml', import.meta.url), 'utf8');
  assert.match(strings, /Des étoiles à l’assiette/);
});
