import React, { useEffect, useRef, useState } from 'react';
import { INTRO_VIDEO_DATA_URI } from '../data/introVideo';
import { EntryButton } from './BrandMark';

interface IntroOverlayProps {
  /** Clinks discrets au contact (verre/assiette/visage). Actifs par défaut (Phil). */
  soundOn: boolean;
  onEnter: () => void;
}

/**
 * Intro v3 approuvée par Phil (« Keep it like that ») : 7,2 s, étoile continue,
 * éclat au contact. À chaque ouverture, désactivable dans les réglages (pied de page),
 * skippable d'un tap. Verticale centrée sur fond noir sur PC, sans étirement.
 */
export const IntroOverlay: React.FC<IntroOverlayProps> = ({ soundOn, onEnter }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !soundOn;
    video.volume = 0.55;
    const play = video.play();
    if (play) {
      play.catch(() => {
        // Autoplay sonore refusé par le navigateur : on rejoue en muet plutôt que bloquer.
        video.muted = true;
        video.play().catch(() => setFinished(true));
      });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') onEnter();
    };
    window.addEventListener('keydown', onKey);
    // Filet de securite : si la video ne demarre pas (WebView), on ne reste
    // jamais bloque sur un ecran noir, le bouton ENTRER apparait.
    const fallback = window.setTimeout(() => setFinished(true), 9000);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(fallback);
    };
  }, [soundOn, onEnter]);

  return (
    <div
      className="fixed inset-0 z-[70] bg-black flex items-center justify-center overflow-hidden touch-manipulation"
      role="dialog"
      aria-modal="true"
      aria-label="Intro Des étoiles à l’assiette — touchez pour passer"
      onClick={onEnter}
    >
      {/* Cadre 9/16 centré sur fond noir : verticale téléphone, jamais étirée sur PC */}
      <div
        className="relative aspect-[9/16] max-h-full"
        style={{ width: 'min(100%, calc(100dvh * 9 / 16))', maxWidth: '100%' }}
      >
        <video
          ref={videoRef}
          src={INTRO_VIDEO_DATA_URI}
          className="absolute inset-0 h-full w-full object-contain pointer-events-none"
          playsInline
          muted={!soundOn}
          autoPlay
          preload="auto"
          onError={() => setFinished(true)}
          onEnded={() => setFinished(true)}
          aria-hidden="true"
        />
        {!finished && (
          <span className="absolute bottom-6 right-6 rounded-full border border-[#E8D9AE]/50 bg-black/60 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#E8D9AE] pointer-events-none">
            Passer
          </span>
        )}
        {finished && (
          <div
            className="absolute inset-x-0 top-[72.2%] z-10 flex justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <EntryButton onClick={onEnter} label="ENTRER" className="bg-black min-h-[64px] px-14" />
          </div>
        )}
      </div>
    </div>
  );
};
