/** Distinction actuelle : 0 = sans étoile aujourd’hui (Bib, Selected, fermé, historique daté). */
export type StarCount = 0 | 1 | 2 | 3;

export type ContinentZone = 'France' | 'Europe' | 'Asie' | 'Amériques' | 'Océanie' | 'Afrique';

export type CuisineCategory =
  | 'Haute Gastronomie Française'
  | 'Cuisine Végétale & Botanique'
  | 'Cuisine Marine & Littorale'
  | 'Avant-Garde & Fermentation'
  | 'Cuisine Alpine & Terroir'
  | 'Gastronomie Japonaise Kaiseki'
  | 'Cuisine Italienne Contemporaine'
  | 'Pâtisserie & Arts Sucrés';

export type TechniqueCategory =
  | 'Cuissons'
  | 'Sauces & Émulsions'
  | 'Fermentation & Maturation'
  | 'Pâtisserie & Textures'
  | 'Découpe & Dressage';

export interface TechniqueEntry {
  id: string;
  term: string;
  category: TechniqueCategory;
  summary: string;
  temperatureOrTiming: string;
  howToPerform: string;
}

export interface TechnicalSheet {
  yieldLabel: string;
  serviceTemp: string;
  equipment: string[];
  criticalTemperatures: { label: string; value: string }[];
  phases: { phase: string; duration: string; details: string }[];
  qualityCheckpoints: string[];
}

export interface StarTimelineItem {
  stars: StarCount;
  year: number;
  restaurant: string;
  note: string;
}

export interface CareerMilestone {
  period: string;
  house: string;
  city: string;
  role: string;
  description: string;
}

export interface RecipeIngredient {
  name: string;
  amount: number | null;
  unit: string;
  prep?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  caption: string;
  angle: string;
  focalNote: string;
}

export interface DishTechnique {
  name: string;
  detail: string;
  /** 'sourcée' = technique documentée pour ce plat/maison ; 'reconstruction' = notre reconstruction de travail. */
  origin: 'sourcée' | 'reconstruction';
  glossaryId?: string;
}

export interface SignatureRecipe {
  title: string;
  subtitle: string;
  story: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: 'Maîtrise' | 'Technique' | 'Exigeante';
  baseServings: number;
  winePairing: string;
  chefTip: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  gallery: GalleryPhoto[];
  techniquesUsed: string[];
  /** Techniques précises du plat, paramètres à l'appui (exigence Phil, lot France 1.4.1). */
  dishTechniques?: DishTechnique[];
  technicalSheet: TechnicalSheet;
}

export type FicheStatus = 'monographie' | 'a-completer';

/** Statut au Guide Michelin (1.8.0) : hors-guide = aucune sélection restaurants dans le pays ; hors-perimetre = sélection limitée à une autre région du pays, maison non évaluée (jamais « non sélectionné »). */
export type GuideStatus = 'hors-guide' | 'hors-perimetre';

/** Distinction datée hors Michelin (1.8.0) : jamais convertie en étoile. */
export interface DatedDistinction {
  label: string;
  year: number;
  source: string;
}

/** Statut de contact (1.5.3) : actif = maison joignable ; ferme/historique = pas d'action trompeuse ; sans-etablissement = parcours daté. */
export type ContactStatus = 'actif' | 'ferme' | 'historique' | 'sans-etablissement';

export interface SourceRef {
  label: string;
  url: string;
  kind: 'michelin' | 'maison' | 'bio' | 'presse';
  checkedAt: string;
}

export interface Chef {
  id: string;
  ficheStatus: FicheStatus;
  name: string;
  nationality: string;
  birthYear: number;
  restaurant: string;
  restaurantAddress: string;
  phone: string;
  website: string;
  stars: StarCount;
  greenStar?: boolean;
  /** Année d'obtention de l'Étoile Verte, mention historique (fin progressive annoncée le 18/05/2026). */
  greenStarYear?: number;
  starYear: number;
  firstStarYear: number;
  starHistory?: StarTimelineItem[];
  city: string;
  departmentCode: string;
  departmentName: string;
  region?: string;
  country: string;
  zone: ContinentZone;
  cuisineType: CuisineCategory;
  specialties: string[];
  quote: string;
  biography: string[];
  culinaryJourney?: CareerMilestone[];
  formerHouses?: string;
  signatureRecipe?: SignatureRecipe;
  /** Statut daté de la maison quand elle a fermé ou changé de chef. */
  houseStatus?: string;
  /** Badge court de distinction actuelle (ex. « Bib Gourmand », « Selected », « Fermé en 2026 »). */
  distinctionLabel?: string;
  /** Hors Michelin (1.8.0) : statut au Guide, badge daté affiché à la place des étoiles, distinctions datées séparées. */
  guideStatus?: GuideStatus;
  guideBadge?: string;
  distinctions?: DatedDistinction[];
  /** Sources vérifiées de la fiche (lot 1 tranche 3 et suivants). */
  sources?: SourceRef[];
  verifiedAt?: string;
  /** Étiquette image : « Illustration » (IA) ou « Photo : Phil » (photo personnelle). */
  illustrationLabel?: string;
  /** Coordonnées cliquables (1.5.3), enrichies depuis contactMeta. */
  contactStatus?: ContactStatus;
  michelinUrls?: string[];
  contactVerifiedAt?: string;
  contactAbsence?: { site?: string; phone?: string; michelin?: string };
}
