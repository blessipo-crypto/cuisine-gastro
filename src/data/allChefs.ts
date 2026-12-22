import { Chef } from '../types/chef';
import { CHEFS_DATA } from './chefs';
import { WORLD_CHEFS_DATA } from './worldRestaurants';
import { LOT1_MONOGRAPHIES } from './lot1Monographies';
import { LOT2_MONOGRAPHIES } from './lot2Monographies';
import { LOT_FRANCE_MONOGRAPHIES } from './lotFranceMonographies';
import { LOT_MONDE_MONOGRAPHIES } from './lotMondeMonographies';
import { LOT_FRANCE2_MONOGRAPHIES } from './lotFrance2Monographies';
import { LOT_MONDE2_MONOGRAPHIES } from './lotMonde2Monographies';
import { LOT_REGIONS_MONOGRAPHIES } from './lotRegionsMonographies';
import { LOT_MONDE_DECOUVERTE_MONOGRAPHIES } from './lotMondeDecouverteMonographies';
import { LOT_HORS_MICHELIN_MONOGRAPHIES } from './lotHorsMichelinMonographies';
import { LOT_LIBAN_MONOGRAPHIES } from './lotLibanMonographies';
import { resolveChefRegion } from './regions';
import { CONTACT_META } from './contactMeta';

// Combine core monographs and expanded global Michelin-starred establishments without circular imports
const seenIds = new Set<string>();
export const ALL_CHEFS_DATA: Chef[] = [...CHEFS_DATA, ...LOT1_MONOGRAPHIES, ...LOT2_MONOGRAPHIES, ...LOT_FRANCE_MONOGRAPHIES, ...LOT_MONDE_MONOGRAPHIES, ...LOT_FRANCE2_MONOGRAPHIES, ...LOT_MONDE2_MONOGRAPHIES, ...LOT_REGIONS_MONOGRAPHIES, ...LOT_MONDE_DECOUVERTE_MONOGRAPHIES, ...LOT_HORS_MICHELIN_MONOGRAPHIES, ...LOT_LIBAN_MONOGRAPHIES, ...WORLD_CHEFS_DATA]
  .filter((chef) => {
    if (seenIds.has(chef.id)) return false;
    seenIds.add(chef.id);
    return true;
  })
  .map((chef) => ({
    ...chef,
    region: resolveChefRegion(chef),
    contactStatus: CONTACT_META[chef.id]?.contactStatus ?? 'actif',
    michelinUrls: CONTACT_META[chef.id]?.michelinUrls ?? [],
    contactVerifiedAt: CONTACT_META[chef.id]?.contactVerifiedAt,
    contactAbsence: CONTACT_META[chef.id]?.contactAbsence,
  }));
