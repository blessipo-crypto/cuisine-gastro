import React from 'react';
import { Phone, ExternalLink, Navigation, Star } from 'lucide-react';
import { Chef } from '../types/chef';

/**
 * Coordonnées cliquables (1.5.3) : rangée d'actions partagée fiche courte
 * et monographie. Site de la maison (officiel seulement si vérifié/daté),
 * Appeler, Itinéraire (recherche cartes construite au clic, aucune
 * coordonnée stockée), Michelin (lien sortant vers la fiche du Guide).
 * Fermées/historiques/sans établissement : aucune action trompeuse,
 * libellés datés, absence dite franchement, jamais un blanc.
 */
export const ContactActions: React.FC<{ chef: Chef }> = ({ chef }) => {
  const status = chef.contactStatus ?? 'actif';
  const actif = status === 'actif';
  const verified = Boolean(chef.contactVerifiedAt);
  const verifiedLabel = chef.contactVerifiedAt
    ? new Date(chef.contactVerifiedAt + 'T00:00:00').toLocaleDateString('fr-FR')
    : null;
  const michelinUrls = chef.michelinUrls ?? [];
  const absence = chef.contactAbsence ?? {};
  const mapsQuery = encodeURIComponent(
    `${chef.restaurant} ${chef.restaurantAddress} ${chef.city} ${chef.country}`,
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  const actionClass =
    'min-h-[48px] px-3.5 inline-flex items-center gap-2 text-xs font-medium text-[#141413] bg-[#FAF9F6] border border-[#B89758] hover:bg-[#141413] hover:text-[#FAF9F6] transition-colors';
  const mutedClass =
    'min-h-[48px] px-3.5 inline-flex items-center gap-2 text-xs font-medium text-[#5C5B57] bg-[#FAF9F6] border border-[#E5E2DC] hover:border-[#B89758] transition-colors';

  const statusNote =
    status === 'ferme'
      ? 'Maison fermée — pas d’appel ni d’itinéraire : coordonnées gardées en historique daté.'
      : status === 'historique'
        ? 'Statut historique — reprise à re-vérifier : pas d’appel ni d’itinéraire tant que ce n’est pas confirmé.'
        : status === 'sans-etablissement'
          ? 'Sans établissement étoilé actuellement — parcours daté : pas d’appel ni d’itinéraire vers l’ancienne maison.'
          : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {chef.website ? (
          <a href={chef.website} target="_blank" rel="noopener noreferrer" className={actif ? actionClass : mutedClass}>
            <ExternalLink className="w-3.5 h-3.5 text-[#B89758] shrink-0" strokeWidth={1.35} aria-hidden="true" />
            <span>
              {actif
                ? verified
                  ? 'Site officiel de la maison'
                  : 'Site de la maison'
                : 'Dernier site connu'}
            </span>
          </a>
        ) : null}
        {actif && chef.phone ? (
          <a href={`tel:${chef.phone.replace(/[^\d+]/g, '')}`} className={actionClass}>
            <Phone className="w-3.5 h-3.5 text-[#B89758] shrink-0" strokeWidth={1.35} aria-hidden="true" />
            <span>
              Appeler · <span className="font-mono tabular-nums">{chef.phone}</span>
            </span>
          </a>
        ) : null}
        {actif ? (
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <Navigation className="w-3.5 h-3.5 text-[#B89758] shrink-0" strokeWidth={1.35} aria-hidden="true" />
            <span>Itinéraire</span>
          </a>
        ) : null}
        {michelinUrls.map((url, idx) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={actionClass}>
            <Star className="w-3.5 h-3.5 text-[#B89758] shrink-0" strokeWidth={1.35} aria-hidden="true" />
            <span>{michelinUrls.length > 1 ? `Fiche Michelin ${idx + 1}` : 'Fiche Michelin'}</span>
          </a>
        ))}
      </div>
      <div className="mt-2.5 space-y-1 text-sm text-[#5C5B57] leading-[1.55]">
        {statusNote && <p>{statusNote}</p>}
        {!chef.website && (
          <p>{absence.site ?? 'Pas de site officiel trouvé.'}</p>
        )}
        {actif && !chef.phone && (
          <p>{absence.phone ?? 'Pas de téléphone renseigné.'}</p>
        )}
        {!actif && chef.phone && (
          <p>
            Dernier téléphone connu, non cliquable :{' '}
            <span className="font-mono tabular-nums">{chef.phone}</span>
          </p>
        )}
        {michelinUrls.length === 0 && (
          <p>{absence.michelin ?? 'Pas de fiche Michelin actuelle.'}</p>
        )}
        {verified ? (
          <p>Coordonnées vérifiées le {verifiedLabel}.</p>
        ) : (
          <p>Coordonnées non revérifiées — à confirmer avant de se déplacer.</p>
        )}
      </div>
    </div>
  );
};
