# Des étoiles à l’assiette

Une encyclopédie gastronomique, franche et directe. *(Anciennement « Atlas des Chefs Étoilés ».)* Sans chichis — avec, quand même, une pincée de poésie : la cuisine, c'est aussi du rêve.

On y cherche par thème, par cuisine, par chef. Chaque fiche va à l'essentiel : biographie, vignette, cursus, restaurant où le chef exerce, recettes phares et techniques utilisées. Assez technique pour les cuisiniers qui savent déjà, assez clair pour ceux qui veulent apprendre.

## Sections

- **Chefs & Maisons** — les fiches chefs et leurs restaurants
- **Grandes Recettes** — les plats qui comptent
- **Plats Signatures** — ce qui fait la réputation d'une maison
- **Savoir-Faire** — les techniques, expliquées sans détour
- **Palmarès** — étoiles et distinctions

Plus un carnet personnel et une liste de courses, gardés sur l'appareil (localStorage), un mode sombre, et une PWA installable. Version Android via Capacitor (`com.atlas.chefsetoiles`).

## Honnêteté des données

Disons-le franchement : c'est une **sélection curatée, pas un atlas exhaustif**. Le Guide Michelin compte environ 3 932 restaurants étoilés dans le monde (éditions 2025) ; cette application en présente une centaine, choisis.

Le Michelin reste la source officielle pour les étoiles. Les fiches sont écrites dans nos mots, à partir des faits : on ne copie ni leurs textes, ni leurs photos, ni leur base.

État actuel, sans détour : **26 monographies complètes** et **80 fiches courtes « À compléter »**. Les 80 affichent ce qu'on sait (chef, maison, étoiles, ville, spécialités, résumé, maisons formatrices, coordonnées) et rien d'autre : pas de recette par gabarit, pas de fiche technique empruntée à un autre chef, pas de photo recyclée, pas de plat présenté avant vérification. Les sections Grandes Recettes et Plats Signatures ne contiennent que les 26 monographies.

La vérification des données (étoiles, restaurants, adresses, cursus, plats) se fait ensuite par lots, avec sources et dates — c'est la tranche 3. Chaque lot vérifié fait passer des fiches de « À compléter » à monographie.

## Technique

- React 19, TypeScript, Vite 8, Tailwind CSS 4
- PWA (vite-plugin-pwa), Android via Capacitor 8
- Gestionnaire de paquets : **npm** (un seul lockfile, `package-lock.json`)

## Lancer en local

```bash
npm ci
npm run dev
```

L'application démarre sur le port 3000.

## Vérifier et construire

```bash
npm run lint    # typecheck TypeScript (tsc --noEmit)
npm test        # tests minimaux (versions, dépendances, honnêteté des fiches)
npm run build   # build de production dans dist/
npm run preview # prévisualiser le build
```

## Android

```bash
npm run android:sync  # build web + synchronisation Capacitor
npm run android:open  # ouvrir le projet dans Android Studio
```

Les assets web copiés dans `android/app/src/main/assets/public/` sont régénérés par la synchronisation : ils ne sont pas versionnés.

## Feuille de route

1. **Base propre** — hygiène du repo, dépendances, README, version. *(fait, 1.1.0)*
2. **Honnêteté des fiches** — plus aucune recette par gabarit présentée comme plat signature ; 80 fiches courtes « À compléter », sans photo ni plat avant vérification. *(fait, 1.2.0)*
3. **Vérification des données** — par lots, fiches sourcées et datées, écrites dans nos mots.
4. **Distribution propre signée** — un APK signé, installable et mettable à jour proprement.
