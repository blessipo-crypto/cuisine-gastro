import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const index = read('index.html');
const css = read('src/index.css');
const intro = read('src/components/IntroOverlay.tsx');
const header = read('src/components/Header.tsx');
const app = read('src/App.tsx');

test('viewport verrouille : pas de zoom/pan parasite dans la WebView', () => {
  assert.match(index, /width=device-width, initial-scale=1\.0, maximum-scale=1\.0, user-scalable=no/);
});

test('page figee sans verrou qui tue le geste interne (regression 1.9.6)', () => {
  assert.doesNotMatch(css, /overflow-x: clip;/);
  assert.doesNotMatch(css, /overscroll-behavior-x: none;/);
  assert.match(css, /#root \{\s+width: 100%;\s+max-width: 100%;\s+height: 100dvh;/);
  assert.match(app, /h-\[100dvh\] w-full max-w-full flex flex-col[^"]*overflow-hidden/);
});

test('intro centree sans 100vw, tap Passer/Entrer fiable', () => {
  assert.doesNotMatch(intro, /100vw/);
  assert.match(intro, /min\(100%, calc\(100dvh \* 9 \/ 16\)\)/);
  assert.match(intro, /overflow-hidden touch-manipulation/);
  assert.doesNotMatch(intro, /touch-none/);
});

test('sliding controle : piste translatee, plus de scroll-snap natif', () => {
  assert.doesNotMatch(css, /scroll-snap-type/);
  assert.match(css, /\.swipe-tabs-container \{[^}]*overflow: hidden;[^}]*touch-action: pan-y;/s);
  assert.match(css, /\.swipe-track \{[^}]*display: flex;[^}]*height: 100%;/s);
  assert.match(css, /\.swipe-tab-panel \{[^}]*overflow-y: auto;[^}]*touch-action: pan-y;/s);
  assert.match(app, /className="swipe-track"/);
  assert.match(app, /translate3d\(calc\(\$\{-activeSectionIndex \* 100\}%/);
});

test('gestes : axe verrouille, seuil, extremites, carrousels ignores', () => {
  assert.match(app, /onTouchStart=\{handleSwipeTouchStart\}/);
  assert.match(app, /onTouchMove=\{handleSwipeTouchMove\}/);
  assert.match(app, /onTouchEnd=\{handleSwipeTouchEnd\}/);
  assert.match(app, /Math\.abs\(dx\) > Math\.abs\(dy\) \* 1\.2/);
  assert.match(app, /const threshold = 56;/);
  assert.match(app, /dx \* 0\.35/);
  assert.match(app, /closest\('\.nested-carousel, input, select, textarea/);
  assert.match(app, /suppressClickUntilRef/);
});

test('navigation onglets sans scroll natif, barre mobile non interceptee', () => {
  assert.doesNotMatch(app, /mainSwipeRef/);
  assert.doesNotMatch(app, /scroll-snap-(type|align)/);
  assert.doesNotMatch(css, /scroll-snap-align/);
  assert.match(app, /const handleSelectSection = \(section: MainSectionTab\)/);
  assert.doesNotMatch(header, /onTouchStart=\{\(e\) => e\.stopPropagation\(\)\}/);
  assert.match(header, /nested-carousel/);
});

test('fluidite sliding : suivi du doigt sans re-render React (1.9.9)', () => {
  assert.doesNotMatch(app, /setDragOffset|setIsDragging/);
  assert.match(app, /const trackRef = useRef/);
  assert.match(app, /requestAnimationFrame/);
  assert.match(app, /track\.style\.transform = `translate3d/);
  assert.match(app, /scheduleDragTransform\(activeSectionIndex/);
  assert.match(css, /\.swipe-track \{[^}]*will-change: transform;[^}]*backface-visibility: hidden;/s);
});
