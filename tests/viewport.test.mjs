import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const index = read('index.html');
const css = read('src/index.css');
const intro = read('src/components/IntroOverlay.tsx');
const header = read('src/components/Header.tsx');
const app = read('src/App.tsx');
const mainActivity = read('android/app/src/main/java/com/atlas/chefsetoiles/MainActivity.java');
const headerBlur = read('src/components/Header.tsx');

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
  // will-change pose pendant le geste seulement, jamais permanent (1.10.0)
  assert.doesNotMatch(css, /\.swipe-track \{[^}]*will-change: transform;/s);
  assert.match(css, /\.swipe-track \{[^}]*backface-visibility: hidden;/s);
  assert.match(app, /track\.style\.willChange = 'transform'/);
});

test('fluidite 1.10.0 : fenetre de montage actif et voisins, pre-montage idle', () => {
  assert.match(app, /const \[mountedPanels, setMountedPanels\]/);
  for (let i = 0; i < 6; i += 1) {
    assert.match(app, new RegExp(`mountedPanels\\.includes\\(${i}\\)`));
  }
  assert.match(app, /activeSectionIndex - 1, activeSectionIndex, activeSectionIndex \+ 1/);
  assert.match(app, /window\.setTimeout/);
  // 1.10.2 : content-visibility retire (hauteur intrinseque fausse = buffer vertical)
  assert.doesNotMatch(css, /content-visibility: auto;/);
  assert.doesNotMatch(headerBlur, /backdrop-blur/);
});

test('son intro 1.10.0 : cliquetis actifs par defaut, autoplay natif Android', () => {
  assert.match(app, /des_etoiles_intro_son_v2/);
  assert.match(app, /getItem\(INTRO_SOUND_STORAGE_KEY\) !== 'off'/);
  assert.match(intro, /video\.volume = 0\.55/);
  assert.match(mainActivity, /setMediaPlaybackRequiresUserGesture\(false\)/);
});

test('finition mobile 1.10.2 : intro sans fleche, scroll vertical libre, Entree valide', () => {
  const search = read('src/components/SearchAndIndexBar.tsx');
  const nav = read('src/components/MobileBottomNav.tsx');
  assert.match(intro, /controls=\{false\}/);
  assert.match(intro, /onPlaying=\{\(\) => setPlaying\(true\)\}/);
  assert.match(intro, /BrandMark/);
  assert.match(css, /webkit-media-controls-overlay-play-button/);
  // un seul panneau de filtres monte, aucun scroller vertical imbrique
  assert.doesNotMatch(search, /swipe-tab-panel/);
  assert.match(search, /activeSearchTab === 'search'/);
  assert.match(search, /onSubmit=\{handleSearchSubmit\}/);
  assert.match(search, /enterKeyHint="search"/);
  assert.match(search, /input\?\.blur\(\)/);
  assert.doesNotMatch(nav, /backdrop-blur/);
  assert.match(nav, /label: 'Accueil',/);
});
