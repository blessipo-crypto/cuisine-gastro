import React, { useEffect, useMemo, useState } from 'react';
import { Landmark, Search, Sparkles, BookOpen, Link2 } from 'lucide-react';
import { PANTHEON_ENTRIES, PantheonEntry } from '../data/pantheon';
import { TECHNIQUES_GLOSSARY } from '../data/techniquesGlossary';

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export const PantheonSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('escoffier');
  const [visuals, setVisuals] = useState<Record<string, string>>({});

  useEffect(() => {
    let alive = true;
    import('../data/pantheonVisuals')
      .then((m) => { if (alive) setVisuals(m.PANTHEON_VISUALS); })
      .catch(() => undefined);
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return PANTHEON_ENTRIES;
    return PANTHEON_ENTRIES.filter((e) =>
      normalize(`${e.name} ${e.house} ${e.city} ${e.contribution} ${e.legacyDish}`).includes(q),
    );
  }, [query]);

  const selected: PantheonEntry =
    PANTHEON_ENTRIES.find((e) => e.id === selectedId) ?? PANTHEON_ENTRIES[0];

  const openEntry = (id: string) => {
    setSelectedId(id);
    window.setTimeout(() => {
      document.getElementById('pantheon-fiche')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <section className="max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12 space-y-10">
      <header className="space-y-3">
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#B89758] font-medium flex items-center gap-2">
          <Landmark className="w-4 h-4" /> Hommage
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#141413]">Le Panthéon</h2>
        <p className="text-base text-[#5C5B57] max-w-2xl leading-[1.6]">
          Ceux qui ont fait la cuisine d’aujourd’hui et ne sont plus là. Escoffier au centre —
          les brigades, l’organisation, la restauration moderne — puis les grands noms qui ont
          marqué l’histoire. Fiches sourcées et datées, comme les autres ; ces disparus ne
          comptent pas dans les 109 chefs actuels.
        </p>
        <label className="flex items-center gap-2 max-w-md border border-[#E5E2DC] bg-white px-3 min-h-[48px]">
          <Search className="w-4 h-4 text-[#B89758] shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un nom, une maison, un apport…"
            className="w-full bg-transparent outline-none text-sm text-[#141413]"
            aria-label="Recherche dans le Panthéon"
          />
        </label>
      </header>

      {/* Frise chronologique */}
      <div aria-label="Frise chronologique du Panthéon" className="overflow-x-auto pb-2">
        <ol className="flex items-start min-w-[720px]">
          {PANTHEON_ENTRIES.map((e, i) => (
            <li key={e.id} className="flex-1 relative pt-5 text-center">
              <span className="absolute top-[7px] left-0 right-0 h-px bg-[#B89758]/50" aria-hidden="true" />
              <button
                type="button"
                onClick={() => openEntry(e.id)}
                className="relative cursor-pointer group px-1"
                aria-label={`Ouvrir la fiche ${e.name}`}
              >
                <span className={`block mx-auto w-3.5 h-3.5 rotate-45 border ${selectedId === e.id ? 'bg-[#B89758] border-[#B89758]' : 'bg-white border-[#B89758] group-hover:bg-[#B89758]/40'}`} />
                <span className="block mt-2 text-[11px] uppercase tracking-[0.14em] text-[#B89758]">{e.birthYear}–{e.deathYear}</span>
                <span className="block font-serif text-sm text-[#141413] leading-tight">{e.name}</span>
                {i === 1 && <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9E1B24] mt-0.5">Le centre</span>}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Cartes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((e) => (
          <button
            key={e.id}
            type="button"
            onClick={() => openEntry(e.id)}
            className={`text-left border bg-white cursor-pointer overflow-hidden ${selectedId === e.id ? 'border-[#B89758]' : 'border-[#E5E2DC] hover:border-[#B89758]/70'}`}
          >
            <span className="relative block aspect-[4/3] bg-[#141413]">
              {visuals[e.id] ? (
                <img src={visuals[e.id]} alt={`${e.visualLabel} — ${e.name}`} className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <span className="absolute inset-0 flex items-center justify-center text-[#B89758]"><Sparkles className="w-6 h-6" /></span>
              )}
              <span className="absolute bottom-2 left-2 text-[9px] uppercase tracking-[0.18em] bg-black/70 text-[#E8D9B0] px-2 py-1">
                {e.visualLabel}
              </span>
            </span>
            <span className="block p-4 space-y-1">
              <span className="block text-[11px] uppercase tracking-[0.16em] text-[#B89758]">{e.datesLabel} · {e.city}</span>
              <span className="block font-serif text-xl text-[#141413]">{e.name}</span>
              <span className="block text-sm text-[#5C5B57] leading-[1.5]">{e.contribution}</span>
            </span>
          </button>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-[#5C5B57]">Aucun nom du Panthéon ne répond à cette recherche.</p>
        )}
      </div>

      {/* Fiche */}
      <article id="pantheon-fiche" className="border border-[#E5E2DC] bg-white scroll-mt-24">
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative bg-[#141413] min-h-[280px]">
            {visuals[selected.id] && (
              <img src={visuals[selected.id]} alt={`${selected.visualLabel} — ${selected.name}`} className="absolute inset-0 w-full h-full object-cover" />
            )}
            <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.18em] bg-black/70 text-[#E8D9B0] px-2 py-1">
              {selected.visualLabel}
            </span>
          </div>
          <div className="p-5 sm:p-8 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#B89758]">{selected.datesLabel} · {selected.house}, {selected.city}</p>
            <h3 className="font-serif text-3xl text-[#141413]">{selected.name}</h3>
            <p className="font-serif italic text-lg text-[#141413] leading-[1.5]">{selected.contribution}</p>
            {selected.biography.map((p, i) => (
              <p key={i} className="text-base text-[#5C5B57] leading-[1.65]">{p}</p>
            ))}
            <p className="text-xs text-[#5C5B57]">{selected.visualCredit}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-0 border-t border-[#E5E2DC]">
          <div className="p-5 sm:p-8 space-y-3 border-b md:border-b-0 md:border-r border-[#E5E2DC]">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#B89758] font-medium">Parcours daté</h4>
            <ul className="space-y-2.5">
              {selected.journey.map((j, i) => (
                <li key={i} className="text-sm leading-[1.55] text-[#5C5B57]">
                  <strong className="text-[#141413]">{j.period}</strong> — {j.text}
                </li>
              ))}
            </ul>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#B89758] font-medium pt-3">Ce qu’il nous a laissé</h4>
            <p className="text-sm leading-[1.6] text-[#5C5B57]">{selected.legacy}</p>
            {selected.legacyLinks.length > 0 && (
              <ul className="space-y-1.5">
                {selected.legacyLinks.map((l, i) => (
                  <li key={i} className="text-sm text-[#5C5B57] flex gap-2">
                    <Link2 className="w-3.5 h-3.5 mt-1 shrink-0 text-[#B89758]" /> {l}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="p-5 sm:p-8 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#B89758] font-medium flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Plat hérité — {selected.legacyDish}
            </h4>
            <p className="text-sm leading-[1.6] text-[#5C5B57]">{selected.dishNote}</p>
            <h5 className="text-[11px] uppercase tracking-[0.18em] text-[#141413] font-medium pt-2">Techniques précises du plat</h5>
            <ul className="space-y-2.5">
              {selected.dishTechniques.map((t, i) => (
                <li key={i} className="text-sm leading-[1.55] text-[#5C5B57]">
                  <span className={`inline-block text-[9px] uppercase tracking-[0.16em] px-1.5 py-0.5 mr-2 ${t.origin === 'sourcée' ? 'bg-[#B89758] text-black' : 'border border-[#B89758] text-[#8A6D35]'}`}>
                    {t.origin}
                  </span>
                  <strong className="text-[#141413]">{t.name}</strong> — {t.detail}
                  {t.glossaryId && TECHNIQUES_GLOSSARY[t.glossaryId] && (
                    <span className="block text-xs text-[#5C5B57] mt-0.5">
                      Au glossaire Savoir-Faire : {TECHNIQUES_GLOSSARY[t.glossaryId].term}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <details className="border-t border-[#E5E2DC] px-5 sm:px-8 py-4">
          <summary className="text-sm text-[#5C5B57] cursor-pointer min-h-[48px] flex items-center">
            Vérifié le {selected.verifiedAt} · Sources ({selected.sources.length})
          </summary>
          <ul className="space-y-1.5 pb-3">
            {selected.sources.map((s, i) => (
              <li key={i} className="text-sm">
                <a href={s.url} target="_blank" rel="noreferrer" className="text-[#8A6D35] underline underline-offset-2">
                  {s.label}
                </a>{' '}
                <span className="text-[#5C5B57]">· vérifié le {s.checkedAt}</span>
              </li>
            ))}
          </ul>
        </details>
      </article>
    </section>
  );
};
