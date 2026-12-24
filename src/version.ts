// Source unique de vérité : la version de package.json, injectée au build
// par vite.config.ts (define __APP_VERSION__). Ne jamais écrire le numéro
// en dur dans l'interface : changer package.json suffit pour l'affichage.
// Android (versionName/versionCode dans android/app/build.gradle) est
// aligné à la main à chaque incrément, gardé par tests/version.test.mjs.
declare const __APP_VERSION__: string;

export const APP_VERSION: string = __APP_VERSION__;
