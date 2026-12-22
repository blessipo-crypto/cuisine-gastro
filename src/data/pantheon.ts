// Panthéon (1.5.0) — hommage aux grands disparus, Escoffier au centre.
// Données séparées des chefs actuels : hors ALL_CHEFS_DATA, compteurs 38·71·109 intacts.
// Fiches écrites dans nos mots, sources liées et datées, divergences dites franchement.
import { DishTechnique, SourceRef } from '../types/chef';

const CHECKED = '22/12/2026';

export interface PantheonEntry {
  id: string;
  name: string;
  birthYear: number;
  deathYear: number;
  datesLabel: string;
  house: string;
  city: string;
  /** Apport, en une phrase franche. */
  contribution: string;
  biography: string[];
  journey: { period: string; text: string }[];
  legacyDish: string;
  dishNote: string;
  dishTechniques: DishTechnique[];
  legacy: string;
  legacyLinks: string[];
  visualLabel: string;
  visualCredit: string;
  sources: SourceRef[];
  verifiedAt: string;
}

export const PANTHEON_ENTRIES: PantheonEntry[] = [
  {
    id: 'careme',
    name: 'Antonin Carême',
    birthYear: 1784,
    deathYear: 1833,
    datesLabel: '1783 ou 1784 – 1833',
    house: 'Pâtisserie rue de la Paix, puis les grandes maisons d’Europe',
    city: 'Paris',
    contribution: 'Le prologue : il codifie la grande cuisine et classe les sauces.',
    biography: [
      'Marie-Antoine Carême naît à Paris le 8 juin 1783 ou 1784 — la divergence est réelle : 1783 selon une lettre de sa fille citée par l’historienne Marie-Pierre Rey, 1784 chez Britannica et dans de nombreuses notices. On affiche les deux, on ne tranche pas en silence. Il meurt à Paris le 12 janvier 1833, avant le Michelin : pas d’étoiles, un autre monde.',
      'Enfant abandonné devenu apprenti pâtissier, il passe ses heures libres au Cabinet des estampes de la Bibliothèque nationale à copier des gravures d’architecture. De là viennent ses pièces montées en temples, pyramides et ruines, en pastillage, sucre et pâte d’amande. Il cuisine pour Talleyrand, le prince régent à Londres, Alexandre Ier, les Rothschild — la cuisine comme diplomatie.',
      'Son apport qui dure : écrire et dessiner la cuisine. Quatre grandes sauces — espagnole, velouté, allemande, béchamel — dont dérivent les autres. C’est l’ancêtre du système des sauces mères qu’Escoffier rationalisera. La toque de 1821 à Vienne lui est attribuée par la tradition : attribution rapportée, présentée comme telle.',
    ],
    journey: [
      { period: 'Vers 1798', text: 'Apprenti chez Bailly, rue Vivienne ; il étudie les gravures d’architecture à la Bibliothèque nationale.' },
      { period: 'Vers 1801', text: 'Sa pâtisserie rue de la Paix, vitrine de pièces montées spectaculaires.' },
      { period: '1815', text: 'Le Pâtissier royal parisien et Le Pâtissier pittoresque : la codification commence.' },
      { period: '1833-1844', text: 'L’Art de la cuisine française au XIXe siècle, achevé et publié après sa mort.' },
    ],
    legacyDish: 'Pièce montée et vol-au-vent',
    dishNote: 'Attributions à manier avec prudence : tout ce qu’on prête à Carême n’est pas vérifiable. La pièce montée, elle, est documentée par ses propres planches.',
    dishTechniques: [
      { name: 'Pièce montée architecturale', detail: 'Pastillage, sucre et pâte d’amande montés d’après des gravures d’architecture — temples, pyramides, ruines. Paramètres de cuisson non publiés dans les sources consultées.', origin: 'sourcée', glossaryId: 'chemise-architecture-pates' },
      { name: 'Quatre grandes sauces, puis les dérivées', detail: 'Espagnole, velouté, allemande, béchamel : des bases liées au roux dont on décline les sauces. Proportions chiffrées non publiées dans les sources consultées.', origin: 'sourcée' },
      { name: 'Reconstruction de travail : roux blond', detail: 'Pour refaire une base à la Carême aujourd’hui : roux cuit jusqu’à couleur paille, mouillé au fond chaud en fouettant, mijotage doux et écumage. Nos paramètres, pas les siens.', origin: 'reconstruction' },
    ],
    legacy: 'Il laisse une cuisine écrite, dessinée, classée. Jules Gouffé, Urbain Dubois et Émile Bernard poursuivent ; Escoffier reprend le système, l’allège et l’organise en brigade.',
    legacyLinks: ['Fiche suivante du Panthéon : Auguste Escoffier, qui simplifie Carême.', 'Glossaire Savoir-Faire : architecture de pâtes.'],
    visualLabel: 'Portrait domaine public',
    visualCredit: 'Portrait d’Antonin Carême, vers 1833, auteur anonyme (d’après Carl von Steuben selon le téléversement), Wikimedia Commons, domaine public — vérifié le 22/12/2026.',
    sources: [
      { label: 'Britannica — Marie-Antoine Carême', url: 'https://www.britannica.com/biography/Marie-Antoine-Careme', kind: 'bio', checkedAt: CHECKED },
      { label: 'British Museum — notice Carême', url: 'https://www.britishmuseum.org/collection/term/BIOG206796', kind: 'bio', checkedAt: CHECKED },
      { label: 'Wikimedia Commons — portrait, vers 1833', url: 'https://commons.wikimedia.org/wiki/File:Portrait_d%27Antonin_Car%C3%AAme.png', kind: 'bio', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'escoffier',
    name: 'Auguste Escoffier',
    birthYear: 1846,
    deathYear: 1935,
    datesLabel: '1846 – 1935',
    house: 'Savoy et Carlton à Londres, Ritz à Paris',
    city: 'Villeneuve-Loubet, Londres, Paris',
    contribution: 'Le centre du Panthéon : les brigades, l’organisation, la cuisine moderne.',
    biography: [
      'Georges Auguste Escoffier naît le 28 octobre 1846 à Villeneuve-Loubet, apprenti à 13 ans chez son oncle à Nice. Il meurt le 12 février 1935 à Monte-Carlo. Entre les deux : le Savoy à Londres en 1890, le Ritz à Paris en 1898, le Carlton à Londres de 1899 à 1920, aux côtés de César Ritz. Le palace moderne naît de ce duo.',
      'Nuance honnête, parce qu’elle compte : Escoffier n’a pas inventé la division du travail en cuisine, il l’a rationalisée. La brigade — saucier, poissonnier, rôtisseur, entremétier, garde-manger, pâtissier, sous chef et sous-chefs — reprend une organisation d’inspiration militaire, nourrie de son passage comme chef à l’état-major de l’armée du Rhin en 1870. C’est ce système, toujours standard dans le monde entier, que ce Panthéon honore.',
      'Il simplifie Carême : garnitures allégées, décors non comestibles écartés, sauces plus légères, menus raccourcis, service à la russe généralisé, service à la carte au Carlton. En 1903, Le Guide culinaire codifie environ cinq mille recettes : un manuel de formation autant qu’un livre de recettes, toujours réédité.',
      'Les sauces mères, là aussi, sont une codification, pas une invention — et la liste diverge selon les éditions. L’édition française de 1903/1912 donne espagnole, velouté, béchamel et tomate comme grandes sauces ; la hollandaise y est une petite sauce, et la mayonnaise y est décrite comme la sauce mère des sauces froides. La liste moderne de cinq, avec hollandaise et sans mayonnaise, vient de la traduction anglaise de 1907. On affiche la divergence plutôt que de trancher en silence.',
      'La pêche Melba, créée au Savoy en 1893 pour la cantatrice Nellie Melba — pêche pochée, glace vanille, coulis de framboise — a une attribution solide. Le tournedos Rossini, en revanche, est d’attribution discutée : Carême, Adolphe Dugléré ou Casimir Moisson sont cités ; Escoffier en a fixé la description canonique, ce qui n’en fait pas l’inventeur certain.',
      'Plus de deux mille cuisiniers formés selon sa Fondation. Le Musée Escoffier de l’Art culinaire, dans sa maison natale de Villeneuve-Loubet, inauguré en 1966 et label Maisons des Illustres, garde la mémoire ; les Disciples Escoffier perpétuent la transmission. Si la restauration moderne existe, elle passe par cette cuisine-là.',
    ],
    journey: [
      { period: '1859', text: 'Apprenti à 13 ans chez son oncle, restaurateur à Nice.' },
      { period: '1865', text: 'Petit Moulin Rouge à Paris.' },
      { period: '1870', text: 'Chef à l’état-major de l’armée du Rhin : l’expérience militaire nourrira la brigade.' },
      { period: '1884', text: 'Rencontre avec César Ritz à Monte-Carlo.' },
      { period: '1890 / 1898 / 1899', text: 'Savoy à Londres, Ritz à Paris, Carlton à Londres.' },
      { period: '1903', text: 'Le Guide culinaire, avec Philéas Gilbert et Émile Fétu.' },
      { period: '1912', text: 'Le Livre des menus.' },
      { period: '1966', text: 'Ouverture du musée dans sa maison natale de Villeneuve-Loubet.' },
    ],
    legacyDish: 'Pêche Melba (1893)',
    dishNote: 'Créée au Savoy pour Nellie Melba, d’abord présentée sur un cygne de glace, simplifiée ensuite. Le tournedos Rossini reste d’attribution discutée — voir la biographie.',
    dishTechniques: [
      { name: 'La brigade par postes', detail: 'Saucier, poissonnier, rôtisseur, entremétier, garde-manger, pâtissier : chacun sa partie, un chef qui orchestre. Technique d’organisation, pas paramètre de cuisson — et c’est elle qui a tout changé.', origin: 'sourcée' },
      { name: 'Sauces liées au roux, puis réduction', detail: 'Espagnole : fond brun, roux brun, tomate. Velouté : fond clair, roux blanc ou blond. Béchamel : lait, roux blanc. Proportions exactes du Guide non vérifiées ici, donc non chiffrées.', origin: 'sourcée', glossaryId: 'extraction-sauce-absolue' },
      { name: 'Pêche pochée, glace vanille, coulis de framboise', detail: 'La composition de 1893 est documentée ; températures et durées du pochage ne sont pas publiées dans les sources consultées.', origin: 'sourcée' },
      { name: 'Reconstruction de travail : pochage de la pêche', detail: 'Sirop léger frémissant, pêche mondée pochée jusqu’à tendreté sans éclater, refroidie dans son sirop. Nos paramètres, pas ceux du Savoy.', origin: 'reconstruction' },
    ],
    legacy: 'Il laisse le système : brigade, Guide, sauces classées, menus composés. Toute la cuisine professionnelle du XXe siècle travaille dans son cadre, même quand elle le conteste.',
    legacyLinks: ['Glossaire Savoir-Faire : extraction de sauce, réduction par condensation.', 'Toutes les fiches chefs de l’app travaillent en brigade — son héritage direct.'],
    visualLabel: 'Photo domaine public',
    visualCredit: 'Auguste Escoffier en 1914, auteur inconnu, tiré de The Gourmet’s Guide to London (1914), Wikimedia Commons, domaine public — vérifié le 22/12/2026.',
    sources: [
      { label: 'Musée Escoffier — Auguste Escoffier', url: 'https://www.musee-escoffier.com/auguste-escoffier', kind: 'maison', checkedAt: CHECKED },
      { label: 'Ministère de la Culture — Musée Escoffier, Maison des Illustres', url: 'https://www.culture.gouv.fr/regions/drac-provence-alpes-cote-d-azur/politique-et-actions-culturelles/le-label-maison-des-illustres-en-provence-alpes-cote-d-azur/musee-escoffier-de-l-art-culinaire-maison-natale-d-auguste-escoffier-a-villeneuve-loubet-06', kind: 'bio', checkedAt: CHECKED },
      { label: 'Britannica — Auguste Escoffier', url: 'https://www.britannica.com/biography/Auguste-Escoffier', kind: 'bio', checkedAt: CHECKED },
      { label: 'Wikimedia Commons — portrait 1914, domaine public', url: 'https://commons.wikimedia.org/wiki/File:Auguste_Escoffier_01.jpg', kind: 'bio', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'brazier',
    name: 'Eugénie Brazier',
    birthYear: 1895,
    deathYear: 1977,
    datesLabel: '1895 – 1977',
    house: 'La Mère Brazier, rue Royale et col de la Luère',
    city: 'Lyon',
    contribution: 'La mère lyonnaise aux six étoiles : deux maisons, trois étoiles chacune, en 1933.',
    biography: [
      'Eugénie Brazier naît le 12 juin 1895 à La Tranclière, dans l’Ain, et meurt le 2 mars 1977 à Sainte-Foy-lès-Lyon. Formée chez la Mère Fillioux à Lyon après la Première Guerre mondiale, elle ouvre son restaurant au 12 rue Royale en 1921, puis une seconde maison au col de la Luère en 1929.',
      'Le fait, vérifié : deux étoiles pour chacune de ses deux maisons en 1932, puis trois étoiles pour chacune en 1933 — six étoiles simultanées, première personne à le réaliser. Elle fait partie de la première promotion trois étoiles, avec Fernand Point et Marie Bourgeois : « première femme trois étoiles » tout court serait donc imprécis ; la formule juste, c’est première à obtenir deux fois trois étoiles. Égalé seulement des décennies plus tard.',
      'Sa cuisine : le produit lyonnais bourgeois, sans surcharge, porté au sommet. Volaille de Bresse en demi-deuil, fond d’artichaut au foie gras, quenelles de brochet sauce Nantua — l’héritage de Fillioux, tenu avec une rigueur de mère.',
    ],
    journey: [
      { period: 'Après 1918', text: 'Apprentissage chez la Mère Fillioux (Françoise Fayolle) à Lyon, puis Brasserie du Dragon.' },
      { period: '1921', text: 'Ouverture de La Mère Brazier, 12 rue Royale, Lyon.' },
      { period: '1929', text: 'Seconde maison au col de la Luère, à Pollionnay.' },
      { period: '1932 / 1933', text: 'Deux étoiles pour chaque maison, puis trois étoiles pour chacune : six étoiles simultanées.' },
    ],
    legacyDish: 'Volaille de Bresse en demi-deuil',
    dishNote: 'Et le fond d’artichaut au foie gras, servi froid selon une source, adaptation héritée de la Mère Fillioux.',
    dishTechniques: [
      { name: 'Demi-deuil : truffe sous la peau', detail: 'Lamelles de truffe noire glissées sous la peau de la poularde, pochage doux en bouillon plutôt que rôtissage : le noir transparaît sous la peau pâle, comme un voile de deuil. Temps et température non publiés dans les sources consultées.', origin: 'sourcée', glossaryId: 'demi-deuil' },
      { name: 'Quenelles de brochet, sauce Nantua', detail: 'Héritées de Fillioux : mousseline de brochet pochée, beurre d’écrevisse. Paramètres non publiés dans les sources consultées.', origin: 'sourcée', glossaryId: 'mousseline-soufflee' },
      { name: 'Reconstruction de travail : pochage doux', detail: 'Bouillon frémissant sans ébullition, volaille immergée et pochée lentement jusqu’à chair nacrée, repos avant découpe. Nos paramètres, pas les siens.', origin: 'reconstruction' },
    ],
    legacy: 'Elle laisse le modèle des Mères lyonnaises au plus haut niveau, et des élèves : Paul Bocuse, commis chez elle au col de la Luère, et Bernard Pacaud. La maison rue Royale, reprise en 2008 par Mathieu Viannay, garde ses plats à la carte.',
    legacyLinks: ['Fiche Panthéon : Paul Bocuse, son commis au col de la Luère.', 'Glossaire Savoir-Faire : demi-deuil, mousseline soufflée.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée de la volaille en demi-deuil — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'La Mère Brazier — histoire d’Eugénie Brazier', url: 'https://lamerebrazier.fr/en/story-eugenie-brazier/', kind: 'maison', checkedAt: CHECKED },
      { label: 'Académie du Goût — que reste-t-il de la Mère Brazier', url: 'https://www.academiedugout.fr/articles/que-reste-t-il-de-la-mere-brazier_3213', kind: 'presse', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'point',
    name: 'Fernand Point',
    birthYear: 1897,
    deathYear: 1955,
    datesLabel: '1897 – 1955',
    house: 'La Pyramide',
    city: 'Vienne',
    contribution: 'La Pyramide, école de la cuisine moderne du produit.',
    biography: [
      'Fernand Point naît le 25 février 1897 à Louhans et meurt le 4 mars 1955 à Vienne. En 1925 — une source donne 1924, divergence mineure — il reprend La Pyramide à Vienne, nommée d’après l’obélisque romain voisin.',
      'Trois étoiles en 1933, première promotion, avec Eugénie Brazier et Marie Bourgeois : dire « premier chef trois étoiles » tout court serait faux. La maison conserve ses trois étoiles jusqu’en 1986, cinquante-trois ans, record présenté par la maison comme unique.',
      'Son apport : le produit d’abord — Rhône, Ampuis, Pilat — un allègement qui préfigure la Nouvelle Cuisine, et une maison-école, « chaudron de la cuisine française », d’où sort la génération suivante.',
    ],
    journey: [
      { period: 'Formation', text: 'Paris (Foyot, Bristol), Cannes, Évian — avec le père de Paul Bocuse.' },
      { period: '1925', text: 'Reprise de La Pyramide à Vienne.' },
      { period: '1933', text: 'Trois étoiles, première promotion du guide.' },
      { period: 'Années 1950', text: 'Il forme Bocuse, les frères Troisgros, Alain Chapel.' },
    ],
    legacyDish: 'Filet de sole aux nouilles Fernand Point',
    dishNote: 'Resté à la carte de Bocuse. Gratin de queues d’écrevisses et loup en feuilleté sont aussi cités ; leurs paramètres originaux ne sont pas publiés dans les sources consultées.',
    dishTechniques: [
      { name: 'Fumet de sole, 20 minutes', detail: 'Tête, peau, arêtes, vin blanc, échalotes, pieds de champignons — version Bocuse publiée par l’Académie du Goût, reconstruction transmise, pas l’original de Point.', origin: 'sourcée' },
      { name: 'Réduction à quelques cuillerées, sabayon-crème', detail: 'Filets pochés au fumet, fumet réduit à quelques cuillerées puis incorporé à un sabayon ou une crème montée.', origin: 'sourcée', glossaryId: 'sabayon-monte' },
      { name: 'Nouilles 5-6 minutes, gril 2-3 minutes', detail: 'Dressage sur nouilles, nappage, passage au gril jusqu’à coloration — paramètres de la version publiée.', origin: 'sourcée', glossaryId: 'reduction-condensation' },
      { name: 'Reconstruction de travail : pochage des filets', detail: 'Fumet frémissant, filets pochés juste nacrés sans ébullition. Nos paramètres, pas ceux de La Pyramide.', origin: 'reconstruction', glossaryId: 'cuisson-unilaterale-nacree' },
    ],
    legacy: 'Il laisse des élèves devenus des maisons : Paul Bocuse, Jean et Pierre Troisgros, Alain Chapel, Louis Outhier, François Bise. La cuisine moderne française passe par Vienne.',
    legacyLinks: ['Fiches Panthéon : Paul Bocuse et Alain Chapel, formés chez lui.', 'Glossaire Savoir-Faire : sabayon monté, réduction par condensation.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée du gratin d’écrevisses et de La Pyramide — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'La Pyramide — l’esprit de la maison', url: 'https://www.lapyramide.com/fr/lesprit-de-la-maison.html', kind: 'maison', checkedAt: CHECKED },
      { label: 'Académie du Goût — filet de sole aux nouilles', url: 'https://www.academiedugout.fr/recettes/filet-de-sole-aux-nouilles_64_2', kind: 'presse', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'bocuse',
    name: 'Paul Bocuse',
    birthYear: 1926,
    deathYear: 2018,
    datesLabel: '1926 – 2018',
    house: 'L’Auberge du Pont de Collonges',
    city: 'Collonges-au-Mont-d’Or',
    contribution: 'Le chef ambassadeur : trois étoiles 1965, Bocuse d’Or, transmission.',
    biography: [
      'Paul Bocuse naît le 11 février 1926 à Collonges-au-Mont-d’Or et y meurt le 20 janvier 2018. Apprenti à Lyon en 1941, commis chez la Mère Brazier au col de la Luère, puis chez Fernand Point à La Pyramide en 1950 : les deux écoles du Panthéon dans un seul parcours.',
      'Première étoile en 1958, Meilleur Ouvrier de France en 1961, deuxième étoile en 1962, troisième en 1965 — conservées jusqu’en 2019, la maison passe à deux étoiles en 2020. Défenseur de la Nouvelle Cuisine avec Gault, Millau et les Troisgros, il devient la figure publique du chef, toque immense et verbe franc.',
      'Sa transmission est institutionnelle : le Bocuse d’Or en 1987, l’Institut Paul Bocuse en 1990, la Fondation en 2004. Une cuisine peut être un drapeau.',
    ],
    journey: [
      { period: '1941', text: 'Apprentissage à La Soierie, Lyon ; commis chez la Mère Brazier au col de la Luère.' },
      { period: '1950', text: 'La Pyramide chez Fernand Point, puis Lucas Carton à Paris.' },
      { period: '1956-1957', text: 'Retour et reprise de l’auberge familiale de Collonges.' },
      { period: '1965', text: 'Troisième étoile ; son nom passe sur l’enseigne.' },
      { period: '1975', text: 'Soupe aux truffes VGE créée à l’Élysée.' },
      { period: '1987 / 1990', text: 'Bocuse d’Or, puis Institut Paul Bocuse.' },
    ],
    legacyDish: 'Soupe aux truffes noires VGE',
    dishNote: 'Créée le 25 février 1975 à l’Élysée pour Valéry Giscard d’Estaing. Le filet de sole Fernand Point, maintenu à sa carte, dit la fidélité aux maîtres.',
    dishTechniques: [
      { name: 'Croûte feuilletée soudée, 220 °C, 18-20 minutes', detail: 'Soupière individuelle, consommé double, truffe noire — 20 g dans une version publiée, 25 g dans une autre, divergence affichée — foie gras, paleron, matignon, Noilly Prat, disque de feuilletage soudé au bord : cuisson à l’étouffée sous croûte, qu’on casse à table.', origin: 'sourcée' },
      { name: 'Cuisson à l’abri', detail: 'Loup en croûte feuilletée, volaille de Bresse en vessie : le geste récurrent de la maison. Paramètres non publiés dans les sources consultées.', origin: 'sourcée' },
      { name: 'Reconstruction de travail : soudure de la croûte', detail: 'Bord de soupière humidifié, disque de feuilletage pressé sans poche d’air, dorure légère. Nos paramètres, pas ceux de Collonges.', origin: 'reconstruction', glossaryId: 'chemise-architecture-pates' },
    ],
    legacy: 'Héritier de Brazier et de Point, il laisse un concours mondial, une école, une fondation — et l’idée que le chef peut porter la cuisine française comme un étendard.',
    legacyLinks: ['Fiches Panthéon : Eugénie Brazier et Fernand Point, ses maîtres.', 'Glossaire Savoir-Faire : architecture de pâtes.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée de la soupe aux truffes en croûte — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'Ministère de l’Agriculture — Paul Bocuse, un parcours semé d’étoiles', url: 'https://agriculture.gouv.fr/paul-bocuse-un-parcours-seme-detoiles', kind: 'bio', checkedAt: CHECKED },
      { label: 'Maison Bocuse — Paul Bocuse', url: 'https://bocuse.fr/en/paul-bocuse.html', kind: 'maison', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'chapel',
    name: 'Alain Chapel',
    birthYear: 1937,
    deathYear: 1990,
    datesLabel: '1937 – 1990',
    house: 'Restaurant Alain Chapel, ex-Mère Charles',
    city: 'Mionnay',
    contribution: 'La pureté du produit, sans spectacle : trois étoiles 1973 à Mionnay.',
    biography: [
      'Alain Chapel naît le 30 décembre 1937 à Lyon et meurt le 10 juillet 1990 à Saint-Rémy-de-Provence. Apprenti chez Jean Vignard à Lyon, puis chez Fernand Point à Vienne, il prend en 1967 la maison familiale de Mionnay, l’ancienne Mère Charles.',
      'Deux étoiles en 1969, trois en 1973, conservées jusqu’à sa mort. Meilleur Ouvrier de France en 1972 selon Le Monde, 1973 selon d’autres sources — divergence signalée. Son livre, La cuisine, c’est beaucoup plus que des recettes, paraît en 1980 selon plusieurs sources, 1977 selon une autre. Le restaurant ferme en février 2012.',
      'Nouvelle Cuisine par évolution plutôt que par rupture : rigueur du produit, cuisine bourgeoise épurée, aucun spectacle. La précision comme politesse envers l’ingrédient.',
    ],
    journey: [
      { period: 'Formation', text: 'Jean Vignard à Lyon, puis Fernand Point à La Pyramide.' },
      { period: '1967', text: 'Chef de la maison familiale à Mionnay.' },
      { period: '1969 / 1973', text: 'Deux étoiles, puis trois étoiles.' },
      { period: '1978', text: 'Alain Ducasse entre dans sa brigade.' },
    ],
    legacyDish: 'Poularde de Bresse en vessie aux truffes, sauce Albufera',
    dishNote: 'Aussi le gâteau de foies blonds de poularde, sauce aux queues d’écrevisses, d’après Lucien Tendret.',
    dishTechniques: [
      { name: 'Pochage en vessie de porc', detail: 'Volaille entière pochée en vessie dans un bouillon de volaille concentré : les jus restent prisonniers, la chair s’imprègne. Paramètres non publiés dans les sources consultées.', origin: 'sourcée', glossaryId: 'impregnation-aromatique' },
      { name: 'Sauce Albufera sans roux farineux', detail: 'Beurre, foie gras et crème à la place du roux classique, petits légumes au lieu du riz — d’après son livre, page 183, cité par une source.', origin: 'sourcée', glossaryId: 'beurre-blanc-emulsion' },
      { name: 'Reconstruction de travail : bouillon concentré', detail: 'Bouillon de volaille réduit jusqu’à napper la cuillère avant le pochage en vessie. Nos paramètres, pas les siens.', origin: 'reconstruction', glossaryId: 'reduction-condensation' },
    ],
    legacy: 'Formé par Point, il forme à son tour : Alain Ducasse, entré dans sa brigade en 1978, le reconnaît comme son principal mentor ; Michel Roux Jr et Michel Troisgros sont aussi cités parmi ses élèves.',
    legacyLinks: ['Fiche Panthéon : Fernand Point, son maître.', 'Glossaire Savoir-Faire : imprégnation aromatique, émulsion.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée du bouillon clair et de la volaille — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'Le Monde — la mort du cuisinier Alain Chapel (1990)', url: 'https://www.lemonde.fr/archives/article/1990/07/12/la-mort-du-cuisinier-alain-chapel_3990722_1819218.html', kind: 'presse', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'loiseau',
    name: 'Bernard Loiseau',
    birthYear: 1951,
    deathYear: 2003,
    datesLabel: '1951 – 2003',
    house: 'La Côte d’Or',
    city: 'Saulieu',
    contribution: 'La cuisine à l’eau : le goût du produit, sans beurre, sans crème, sans farine.',
    biography: [
      'Bernard Loiseau naît le 13 janvier 1951 à Chamalières. Apprenti chez Jean et Pierre Troisgros à Roanne de 1968 à 1971 — la maison obtient sa troisième étoile l’année de son arrivée — il devient chef à Paris chez Claude Verger, puis gérant de La Côte d’Or à Saulieu en 1975, ancienne maison d’Alexandre Dumaine. Propriétaire en 1982.',
      'Première étoile en 1977, deuxième en 1981, troisième en 1991. En 1998, sa société devient la première société de restauration cotée en Bourse en France. Son apport tient en une phrase : la cuisine à l’eau, cuisine des essences — déglacer à l’eau plutôt qu’au fond ou à la crème, lier aux purées de légumes, cuire chaque élément séparément et réunir au dernier moment.',
      'Il meurt le 24 février 2003 à Saulieu, à 52 ans. Dominique Loiseau reprend la tête du groupe, Patrick Bertron, son second pendant vingt et un ans, la cuisine. La maison, aujourd’hui dirigée en cuisine par Louis-Philippe Vigilant, conserve deux étoiles : les classiques restent à la carte, l’œuvre continue.',
    ],
    journey: [
      { period: '1968-1971', text: 'Apprenti chez les frères Troisgros à Roanne ; CAP en 1971.' },
      { period: '1975', text: 'Gérant de La Côte d’Or à Saulieu.' },
      { period: '1977 / 1981 / 1991', text: 'Première, deuxième, puis troisième étoile ; propriétaire en 1982.' },
      { period: '1998', text: 'Première société de restauration cotée en Bourse en France.' },
      { period: '2003', text: 'Sa mort à Saulieu ; Dominique Loiseau et Patrick Bertron continuent la maison.' },
    ],
    legacyDish: 'Jambonnettes de grenouilles, purée d’ail, jus de persil',
    dishNote: 'Le plat-manifeste de la cuisine à l’eau : trois éléments cuits séparément, réunis au dressage, aucun liant gras.',
    dishTechniques: [
      { name: 'Ail blanchi en eaux renouvelées', detail: 'Jusqu’à quatre blanchiments dans une version publiée, trois puis davantage dans une autre — divergence affichée — puis purée détendue au lait, douceur sans âcreté.', origin: 'sourcée', glossaryId: 'desseralite-naturelle' },
      { name: 'Jus de persil, vert fixé à l’eau glacée', detail: 'Persil bouilli en eau salée 4-5 minutes ou 7 minutes selon les versions, rafraîchi à l’eau glacée pour fixer le vert, mixé en jus.', origin: 'sourcée' },
      { name: 'Jambonnettes dorées 3-4 minutes', detail: 'Manchonnées, farinées légèrement, dorées au beurre 3-4 minutes, égouttées ; dressage séparé : jus au fond, purée au centre, cuisses autour.', origin: 'sourcée', glossaryId: 'arrosage-beurre-mousseux' },
      { name: 'Reconstruction de travail : déglacer à l’eau', detail: 'Sucs de cuisson repris à l’eau, réduction courte, goût net sans fond ni crème. Notre geste de travail, dans son esprit.', origin: 'reconstruction', glossaryId: 'reduction-condensation' },
    ],
    legacy: 'Apprenti des Troisgros, il laisse une grammaire — l’eau, les essences, la séparation des cuissons — et une maison toujours étoilée à Saulieu, tenue par les siens.',
    legacyLinks: ['Glossaire Savoir-Faire : dessalage naturel, réduction par condensation.', 'La Côte d’Or à Saulieu conserve deux étoiles sous Louis-Philippe Vigilant.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée des jambonnettes au jus de persil — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'Relais Bernard Loiseau — la gastronomie', url: 'https://www.bernard-loiseau.com/fr/bernardloiseau-gastronomie.html', kind: 'maison', checkedAt: CHECKED },
      { label: 'Relais & Châteaux — La Côte d’Or', url: 'https://www.relaischateaux.com/fr/restaurant/la-cote-d-or/', kind: 'maison', checkedAt: CHECKED },
      { label: 'Nouvelles Gastronomiques — 50 ans de Bernard Loiseau à Saulieu', url: 'https://nouvellesgastronomiques.com/50-ans-bernard-loiseau-a-saulieu/', kind: 'presse', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
  {
    id: 'robuchon',
    name: 'Joël Robuchon',
    birthYear: 1945,
    deathYear: 2018,
    datesLabel: '1945 – 2018',
    house: 'Jamin, puis les Ateliers Robuchon',
    city: 'Paris, puis le monde',
    contribution: 'La précision extrême au service du produit, diffusée dans le monde entier.',
    biography: [
      'Joël Robuchon naît le 7 avril 1945 à Poitiers et meurt le 6 août 2018 à Genève. Apprenti au Relais de Poitiers en 1960, compagnonnage dès 1966, chef du Concorde Lafayette en 1974 à la tête d’une brigade de quatre-vingt-dix, Meilleur Ouvrier de France en 1976.',
      'Jamin, à Paris, obtient une étoile en 1982, la deuxième en 1983, la troisième en 1984 — une par an. Le cumul célèbre, 32 étoiles, s’entend sur l’ensemble de ses établissements au sommet, pas pour un seul restaurant : la formule exacte compte. « Cuisinier du siècle » pour Gault & Millau en 1989 ou 1990 selon les sources.',
      'Son apport : une simplicité apparente et une précision extrême, le produit au centre, des saveurs lisibles — principe rapporté : pas plus de trois saveurs décelables dans l’assiette. Le concept d’Atelier, dès 2003, diffuse ce modèle de Tokyo à Las Vegas.',
    ],
    journey: [
      { period: '1960', text: 'Apprenti au Relais de Poitiers ; compagnonnage dès 1966.' },
      { period: '1974 / 1976', text: 'Chef du Concorde Lafayette ; Meilleur Ouvrier de France.' },
      { period: '1981', text: 'Ouverture de Jamin à Paris ; la purée est à la carte dès l’ouverture.' },
      { period: '1982-1984', text: 'Une étoile par an, jusqu’à la troisième.' },
      { period: '2003', text: 'Concept Atelier Robuchon, diffusion mondiale.' },
    ],
    legacyDish: 'Purée de pommes de terre',
    dishNote: 'À la carte dès 1981 : le plat le plus simple devenu signature, affaire de proportions et de geste. Crème de chou-fleur au caviar et raviolis de langoustines sont aussi cités ; leurs paramètres ne sont pas publiés dans les sources consultées.',
    dishTechniques: [
      { name: 'Proportions publiées : 1 kg de rattes, 250 g de beurre, 25 cl de lait', detail: 'Beurre très froid, lait bouillant : les chiffres sont documentés, c’est la signature.', origin: 'sourcée' },
      { name: 'Moulin fin, desséchage, beurre froid avant le lait', detail: 'Cuisson en robe départ eau froide salée, épluchage à chaud, moulin à grille fine, desséchage sur feu doux, beurre froid incorporé petit à petit, puis lait bouillant en filet, tamis pour les puristes, jamais de robot.', origin: 'sourcée', glossaryId: 'beurre-noisette-clarifie' },
      { name: 'Reconstruction de travail : quenelle nette', detail: 'Purée chaude dressée à la cuillère mouillée, surface lissée sans écraser. Nos paramètres, pas les siens.', origin: 'reconstruction' },
    ],
    legacy: 'Formé notamment auprès de Jean Delaveyne, il forme à son tour Gordon Ramsay, Frédéric Anton, Olivier Bellin, Éric Briffard. La rigueur comme langue commune des cuisines du monde.',
    legacyLinks: ['Glossaire Savoir-Faire : beurre clarifié, gestes de précision.', 'Olivier Bellin, formé chez lui, figure dans les fiches chefs de l’app.'],
    visualLabel: 'Illustration',
    visualCredit: 'Illustration IA noir et or, inspirée de la purée en quenelle — aucun visage fabriqué, aucune photo copiée.',
    sources: [
      { label: 'Smithsonian Magazine — le cuisinier du siècle et sa purée', url: 'https://www.smithsonianmag.com/smart-news/chef-century-joel-robuchon-potato-180969892/', kind: 'presse', checkedAt: CHECKED },
    ],
    verifiedAt: CHECKED,
  },
];
