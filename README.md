# Des étoiles à l’assiette

Une encyclopédie gastronomique, franche et directe. *(Anciennement « Atlas des Chefs Étoilés ».)* Sans chichis — avec, quand même, une pincée de poésie : la cuisine, c'est aussi du rêve.

On y cherche par thème, par cuisine, par chef. Chaque fiche va à l'essentiel : biographie, vignette, cursus, restaurant où le chef exerce, recettes phares et techniques utilisées. Assez technique pour les cuisiniers qui savent déjà, assez clair pour ceux qui veulent apprendre.

## Sections

- **Chefs & Maisons** — les fiches chefs et leurs restaurants
- **Grandes Recettes** — les plats qui comptent
- **Plats Signatures** — ce qui fait la réputation d'une maison
- **Savoir-Faire** — les techniques, expliquées sans détour
- **Palmarès** — étoiles et distinctions
- **Panthéon** — hommage aux grands disparus, Escoffier au centre (1.5.0)

Plus un carnet personnel et une liste de courses, gardés sur l'appareil (localStorage), et une PWA installable.

**Identité (1.4.0)** : mode sombre noir et or par défaut (le clair reste une option, choix mémorisé), icône et bouton d'entrée Direction B « le ciel étoilé », intro de 7,2 secondes à chaque ouverture — skippable d'un tap, désactivable dans les réglages du pied de page, petit son de clinks discrets en option désactivée par défaut. Version Android via Capacitor (`com.atlas.chefsetoiles`).

> « le plat il est plus qu'à moi parce qu'il a été conçu par mon cerveau, il vient de ma tête, de mes goûts, de mon rythme, de mon savoir-faire, donc c'est plus que à moi » — **Phil**

## Honnêteté des données

Disons-le franchement : c'est une **sélection curatée, pas un atlas exhaustif**. Le Guide Michelin compte environ 3 932 restaurants étoilés dans le monde (éditions 2025) ; cette application en présente une centaine, choisis.

Le Michelin reste la source officielle pour les étoiles. Les fiches sont écrites dans nos mots, à partir des faits : on ne copie ni leurs textes, ni leurs photos, ni leur base.

État actuel, sans détour : **62 monographies** et **61 fiches courtes « À compléter »** (123 chefs), dont 4 monographies hors Michelin (1.8.0) sans étoile ni fiche du Guide, badge daté à la place des étoiles. Les 61 affichent ce qu'on sait (chef, maison, étoiles, ville, spécialités, résumé, maisons formatrices, coordonnées) et rien d'autre : pas de recette par gabarit, pas de fiche technique empruntée à un autre chef, pas de photo recyclée, pas de plat présenté avant vérification. Les sections Grandes Recettes et Plats Signatures ne contiennent que les monographies.

**Lot 1 de vérification (1.3.0)** : Gérald Passédat et Édouard Loubet en monographies de parcours datées (maison historique, étoiles avec années, statut actuel dit franchement), Hugo Roellinger et Ronan Kervarrec promus depuis « À compléter ». Chaque fiche du lot porte ses sources avec liens et date de vérification, affichées en bas de fiche (« Vérifié le … · Sources »). Plat signature seulement quand une source le nomme ; recette présentée comme reconstruction technique dans nos mots. Images du lot : illustrations IA originales étiquetées « Illustration », inspirées de l'esprit des plats, jamais copiées d'une photo — les vraies photos restent sur les sites officiels des maisons, liés depuis les fiches. Olivier Bellin : fiche gardée, statut corrigé « fermé en 2026 » (monographie de parcours livrée en 1.6.0).

**Lot 2 de vérification (1.3.1, côté monde)** : Disfrutar (Barcelone), Maaemo (Oslo), Odette (Singapour) et Le Bernardin (New York) promus depuis « À compléter », mêmes règles que le lot 1 — sources avec liens et date de vérification, plat seulement quand une source le nomme, recette en reconstruction technique dans nos mots, illustrations IA étiquetées jamais copiées, vraies photos sur les sites officiels liés depuis les fiches. Alinea (Chicago) : statut corrigé « deux étoiles depuis la sélection 2025 », sans promotion.

**Lot France de vérification (1.4.1)** : La Villa Madie à Cassis créée (Dimitri Droisneau, trois étoiles confirmées en 2026, fermeture saisonnière datée), Virginie Giboire, Julien Lemarié et Lionel Hénaff promus depuis « À compléter », mêmes règles de sources datées et de corrections franches. Première fiche avec de vraies photos : les cinq photos personnelles de Phil à la Villa Madie, créditées « Photo : Phil », métadonnées EXIF supprimées, galerie chargée à la demande ; le pigeon en vignette n’est pas présenté comme plat signature. Techniques précises par plat, paramètres à l’appui, étiquetées « sourcée » ou « reconstruction ». Nicolas Carro à Carantec, où Phil a aussi mangé, créé en 1.6.0.

**Panthéon (1.5.0)** : sixième section, hommage à ceux qui ont fait la cuisine moderne — dossier Auguste Escoffier (brigades, *Guide culinaire*, sauces mères, nuances et attributions discutées dites franchement) et sept fiches sourcées/datées : Antonin Carême, Eugénie Brazier, Fernand Point, Paul Bocuse, Alain Chapel, Bernard Loiseau, Joël Robuchon. Données séparées des chefs actuels : les compteurs d’alors ne bougent pas. Portraits anciens domaine public crédités quand vérifiés fichier par fichier ; pour les modernes, illustrations IA noir et or étiquetées, sans visage fabriqué. Techniques précises du plat hérité, étiquetées « sourcée » ou « reconstruction ».

**Lot monde de vérification (1.5.1)** : Asador Etxebarri (Axpe, le feu et le bois par produit), Geranium (Copenhague, sans viande depuis 2022, signatures renoncées dites franchement), Mingles (Séoul, jang fermentés) et Pujol (Mexico, mole madre vivant depuis 2013, âge toujours daté) promus depuis « À compléter », mêmes règles de sources datées, techniques précises étiquetées « sourcée » ou « reconstruction », illustrations IA étiquetées. Corrections sans promotion : De Librije (Jonnie Boer mort le 23 avril 2025, trois étoiles conservées, Thérèse Boer et Nelson Tanate) et scission de la fiche qui confondait Sühring (trois étoiles, guide Thaïlande 2026) et Gaggan (une étoile) — deux maisons distinctes, donc une fiche de plus : compteurs 42 · 68 · 110.

**Corrections de distinctions (1.5.2)** : 14 fiches corrigées sans promotion, après re-vérification sur le Guide Michelin officiel, les sites des maisons et la presse recoupée (sources liées et datées du 22 décembre 2026 sur chaque fiche). Georges Blanc 2 étoiles (3 de 1981 à 2024), Christopher Coutanceau 3 étoiles retrouvées en 2025 (+ étoile verte), SaQuaNa Bib Gourmand (2 étoiles 2010-2020), Le Suquet 1 étoile (rendues en 2017, 2 réattribuées en 2019, rétrogradation 2026), Olivier Nasti 2 étoiles, jamais 3. Maisons fermées, renommées ou sorties du guide gardées en historique daté, badge franc et étoiles passées toujours datées : Noma (3 étoiles 2021-2025, rouvert en 2026 sans étoile), Les Rosiers (fermée définitivement), Aqua Wolfsburg et Le Sarkara (fermés en 2026, nuance définitive/saisonnière dite pour le Sarkara), Roscanvec, Boisgelin (ex-Coatguelen) et Rivage (ex-Petit Hôtel du Grand Large) en Selected, La Ville Blanche sans étoile avec reprise à re-vérifier. Les Confidences au San Régis requalifiée franchement : jamais étoilée retrouvée, pas trois étoiles, chef Erwan Ledru depuis septembre 2025. Compteurs inchangés 42 · 68 · 110 ; total d’étoiles actuelles recalculé : 245 (265 avant corrections). Une veille interne, sans données publiées, signale les divergences à re-vérifier sur les sources officielles avant toute correction.

**Coordonnées cliquables (1.5.3)** : chaque fiche, courte ou monographie, porte la même rangée d'actions — site de la maison (« officiel » seulement quand les coordonnées sont vérifiées et datées), appeler, itinéraire (recherche cartes construite au clic, aucune coordonnée stockée) et fiche Michelin en lien sortant vers le Guide (101 liens contrôlés le 22 décembre 2026, aucune donnée du Guide publiée). Maisons fermées, historiques ou sans établissement étoilé : pas d'appel ni d'itinéraire trompeurs, dernier site/téléphone connu dit comme tel, absence de site, de téléphone ou de fiche Michelin dite franchement avec sa date, jamais un blanc. Les 84 fiches anciennes non revérifiées l'affichent discrètement ; leur revérification viendra par lots. Olivier Bellin aligné sur le modèle des distinctions actuelles : 0 étoile aujourd'hui, deux étoiles historiques — total d'étoiles actuelles recalculé : 243. Compteurs inchangés 42 · 68 · 110.

**Contacts cœur (1.5.4)** : les 26 monographies d'origine revérifiées le 22 décembre 2026 contre les sites des maisons (téléphone accepté seulement depuis ces sources) — 15 confirmées telles quelles, 11 corrigées : Bacquié (site, adresse et téléphone de La Table des Amis au Mas les Eydins, Bonnieux, 2 étoiles), Donckele (téléphone direct de Plénitude, La Vague d'Or complétée, saison estivale), Mazzia, Marcon, Gagnaire, Smyth, Kikunoi, RyuGin, Schauenstein et San Régis (domaine, adresse ou numéro direct canoniques), Noma (contacts exacts, statut daté). Statuts verrouillés : Préalpato signe le Goûter pâtissier, Erwan Ledru chef des Confidences, jamais étoilée ; Central Lima jamais étoilé (pas de guide au Pérou), les 2 étoiles sont celles de Maz Tokyo (Santiago Fernández, chef exécutif) — total d'étoiles actuelles recalculé : 244 ; Dame de Pic Paris fermée en 2026 et Lausanne jusqu'au 31/12/2026 dites datées ; co-directions Arzak, Schauenstein (Marcel Skibba) et Marcon (Paul) nommées. Mention « Coordonnées non revérifiées » : 84 → 58 fiches. Compteurs inchangés 42 · 68 · 110.

**Lot France de vérification (1.6.0)** : Nicolas Carro à l’Hôtel de Carantec créé (une étoile 2020, palmarès Bretagne 2026, pas de signature unique officiel, ormeau de Roscoff emblématique selon le chef, photo personnelle de Phil créditée « Photo : Phil », artichaut et poisson grillé, pas un plat signature), Mathieu Guibert promu avec la correction qui compte — étoiles obtenues sous Philippe Vételé en 2002 et 2010, reprises et conservées depuis 2016, Turbot des Deux Frères emblématique, huîtres 4 états création Vételé créditée —, Olivier Bellin en monographie de parcours datée, table gastronomique fermée définitivement en septembre 2026, bouillie d’avoine aux coquillages signature historique, aucune action trompeuse, et Jérémie Le Calvez promu (une étoile depuis février 2014, homard bleu au barbecue signature selon une critique de 2023, attribution dite). Illustrations IA noir et or étiquetées pour Guibert, Bellin et Le Calvez. Compteurs 46 · 65 · 111 ; étoiles actuelles 245 (Carro +1) ; coordonnées non revérifiées 58 → 55.

**Lot monde de vérification (1.6.1)** : Quintessence à Tokyo promu (Shuzo Kishida, trois étoiles dès la première édition Tokyo, édition 2008, sans interruption sur 19 éditions, bavarois au lait de chèvre et glace à la meringue grillée signatures de la presse étiquetées comme telles, rôti fractionné 220–240 °C, 1 minute de chauffe et 5 minutes de repos répétés, téléphone de réservation corrigé), DiverXO à Madrid (Dabiz Muñoz, trois étoiles maintenues à l’édition Espagne & Andorra 2027, absence franche de signature, menu-lienzos réécrit en continu, wok de 8 secondes documenté, projet La Finca abandonné en 2024 dit), SingleThread à Healdsburg (Kyle Connaughton, trois étoiles et étoile verte maintenues à l’édition Californie 2026, naissance corrigée 1976 avec prudence, absence franche de signature, hassun en format et 72 micro-saisons, ferme à 70 % des produits frais seulement) et D.O.M. à São Paulo (Alex Atala, deux étoiles maintenues en 2026, guide suspendu de 2021 à 2023 dit sans « sans interruption », filhote au tucupi signature historique, fourmi saúva emblème non garantie au menu, avertissement tucupi jamais cru avec protocole Embrapa, téléphone corrigé). Signatures gabarit des quatre fiches courtes supprimées. Illustrations IA noir et or étiquetées. Compteurs 50 · 61 · 111 ; étoiles actuelles inchangées 245 ; coordonnées non revérifiées 55 → 51.

**Lot France régions (1.7.0)** : quatre créations. Marc Veyrat en monographie de carrière datée — trois fois trois étoiles, deux fois 20/20 Gault & Millau, sans étoile au guide 2026, gastronomique de Megève en pause cet hiver, Rural ouvert le 19/12/2026, 2019 raconté factuellement, œuf de trois heures à la berce sans température inventée —, Alexandre Gauthier à La Grenouillère (deux étoiles, La Madelaine-sous-Montreuil, grenouilles signature revendiquée), Fanny Rey à Saint-Rémy (deux étoiles depuis le 31/03/2025, tomate green zebra, assaisonnement par la mer sans sel ajouté, lien Michelin non récupéré dit franchement) et Nadia Sammut à La Fenière, Cadenet (étoile de la maison depuis 1995 maintenue, première table étoilée 100 % sans gluten, pois chiche intégral, ouverture hivernale vérifiée). Illustrations IA noir et or étiquetées. Compteurs 54 · 61 · 115 ; étoiles actuelles 245 → 250 ; France 59 → 63 maisons. **Étoile Verte historique** : Michelin a annoncé le 18/05/2026 la fin progressive du dispositif, remplacé par la plateforme éditoriale Voix Engagées lancée le 01/06/2026 ; toutes les mentions deviennent historiques datées (année d'obtention quand elle est vérifiée), filtre renommé « Étoile Verte historique », jamais au présent sans date.

**Lot monde étoilé découverte (1.7.1)** : quatre créations hors des pays déjà couverts ou en marge. Ana Roš à Hiša Franko, Kobarid (Slovénie) — entrée directe à deux étoiles au premier guide 2020, trois étoiles le 19/09/2023 maintenues en 2026, seule maison trois étoiles du pays, Étoile Verte en mention historique datée, absence franche de signature, classiques beignet de maïs/fromage blanc fermenté/œufs de truite fumés et pomme de terre en croûte de foin, menu 2026 « Euphorest » co-signé Yvonne Melee Simon —, Garima Arora à Gaa, Bangkok (ouverture avril 2017, première femme indienne étoilée au guide 2019, deux étoiles guide 2024 et guide Thaïlande 2027, convention annonce/édition écrite, The Tandoori Story durian semi-mûr au tandoor, présence au menu non garantie, aucune température de tandoor écrite sans source), Jeremy Chan à Ikoyi, Londres (ouverture juillet 2017, deux étoiles guide 2026 au 180 Strand, étiquette « restaurant africain/nigérian » refusée par le chef et traitée franchement, smoked jollof rice confirmé par le 50 Best en 2026, plantain signature historique, paramètres publiés tomates carbonisées, huile à plus de 280 °C, plantain 170 °C 4 minutes) et Sam Tran à Gia, Hanoï (parmi les quatre premiers étoilés du Vietnam en 2023, Young Chef Award 2023, une étoile maintenue 2023-2026, guide 2026 : 11 une-étoile, aucune deux/trois étoiles, absence franche de signature, chou grillé au mắm nêm emblématique daté, aucun procédé importé d’autres maisons). Illustrations IA noir et or étiquetées ; aucune URL Michelin inventée, liens du Guide à relier, absence dite. Compteurs 58 · 61 · 119 ; étoiles actuelles 250 → 258 ; monde 52 → 56 maisons. **Garde-fou découvertes : 8/15** après ce lot.

**Lot monde hors Michelin (1.8.0)** : quatre créations sans étoile, badge daté à la place des étoiles, distinctions datées dans un champ séparé, jamais converties en étoiles, filtre « Hors Michelin », `michelinUrls: []` et absence dite. Pía León à Kjolle, Lima — aucune sélection restaurants Michelin au Pérou (14 hôtels Clefs Michelin oct. 2025, programme hôtelier distinct), n°9 mondial 2025, n°7 en 2026, n°2 Amérique latine 2025, n°1 en 2026, World’s Best Female Chef 2021, entrée à Central en 2009/2010 divergence dite, « Muchos Tubérculos » signature la plus reconnaissable (50 Best 2026), composition évolutive datée —, Rodolfo Guzmán à Boragó, Santiago — aucune sélection restaurants au Chili (17 hôtels Clefs oct. 2025), n°23 mondial 2025, n°22 en 2026, n°6 Amérique latine 2025 + Icon Award, n°9 en 2026, absence franche de plat unique, menu signature « Endémica », plus de 200 cueilleurs, marraqueta affinée 3 semaines au feu de bois —, Ben Shewry à Attica, Melbourne — badge corrigé « Hors périmètre Michelin — sélection australienne limitée à South Australia au 22/12/2026 », Melbourne/Victoria non évaluée, jamais « non sélectionné », pic n°20 mondial 2018, 2 chapeaux Good Food Guide édition 2026, pomme de terre cuite dans sa terre signature historique hāngi, paramètres publiés 3 h à 180 °C puis 4–5 h à 100 °C, curd fumé à froid 2 °C 20 minutes — et Kobus van der Merwe à Wolfgat, Paternoster — aucune sélection restaurants en Afrique du Sud (32 hôtels Clefs 2026), faux Bib Gourmand 2026 écarté, 2 étoiles Eat Out 2025 et 2026 toujours « Eat Out, pas Michelin », absence revendiquée de plat unique, menu Strandveld en 7 services, 20 convives, aucun téléphone publié, absence dite. Illustrations IA noir et or étiquetées ; aucune photo copiée, aucune URL inventée. Compteurs 62 · 61 · 123 ; étoiles actuelles inchangées 258 ; monde 56 → 60 maisons. **Garde-fou découvertes : 12/15** après ce lot — il reste 3, relevable plus tard si besoin.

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
3. **Vérification des données** — par lots, fiches sourcées et datées, écrites dans nos mots. *(lot 1 fait, 1.3.0, France : Passédat, Loubet, Roellinger, Kervarrec ; lot 2 fait, 1.3.1, monde : Disfrutar, Maaemo, Odette, Le Bernardin ; lots en alternant France et monde. Prochain lot France : la Villa Madie à Cassis, avec les photos personnelles de Phil.)*
4. **Distribution propre signée** — un APK signé, installable et mettable à jour proprement.
