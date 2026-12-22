import React from 'react';

/**
 * Identité Direction B « le ciel étoilé » (approuvée par Phil le 2026-12-22) :
 * constellation en arc, étoile d'or, assiette en cercles concentriques, noir et or.
 * Même style pour l'icône téléphone/PWA/Android et le bouton d'entrée.
 */
export const BrandMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 512 512" className={className} role="img" aria-label="Des étoiles à l’assiette">
    <rect width="512" height="512" rx="110" fill="#0B0B0D" />
    {/* Constellation */}
    <g fill="#E8D9AE">
      <path d="M92 196l3.5 9 9 3.5-9 3.5L92 221l-3.5-9-9-3.5 9-3.5z" />
      <path d="M140 148l4 10.5 10.5 4-10.5 4L140 177l-4-10.5-10.5-4 10.5-4z" />
      <path d="M200 116l4.5 12 12 4.5-12 4.5L200 149l-4.5-12-12-4.5 12-4.5z" />
      <path d="M256 104l4 10.5 10.5 4-10.5 4L256 133l-4-10.5-10.5-4 10.5-4z" />
      <path d="M312 116l4.5 12 12 4.5-12 4.5L312 149l-4.5-12-12-4.5 12-4.5z" />
      <path d="M372 148l4 10.5 10.5 4-10.5 4L372 177l-4-10.5-10.5-4 10.5-4z" />
      <path d="M420 196l3.5 9 9 3.5-9 3.5L420 221l-3.5-9-9-3.5 9-3.5z" />
      <circle cx="168" cy="128" r="3" />
      <circle cx="230" cy="108" r="2.6" />
      <circle cx="284" cy="108" r="2.6" />
      <circle cx="344" cy="128" r="3" />
    </g>
    {/* Étoile centrale */}
    <path
      d="M256 168c4 34 12 46 46 50-34 4-42 16-46 50-4-34-12-46-46-50 34-4 42-16 46-50z"
      fill="#F0DFA8"
    />
    {/* Assiette */}
    <circle cx="256" cy="372" r="86" fill="none" stroke="#D9C58A" strokeWidth="4" />
    <circle cx="256" cy="372" r="60" fill="none" stroke="#D9C58A" strokeWidth="3" />
  </svg>
);

/** Bouton d'entrée Direction B : pilule noir et or, étoile, serif — même style que l'icône. */
export const EntryButton: React.FC<{
  onClick: () => void;
  label?: string;
  className?: string;
}> = ({ onClick, label = 'Entrer', className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`min-h-[52px] inline-flex items-center justify-center gap-2.5 px-9 py-3 rounded-full bg-[#14120C] border border-[#B89758] text-[#F0DFA8] font-serif text-xl tracking-wide shadow-[0_0_24px_rgba(184,151,88,0.25)] hover:bg-[#1E1A10] hover:shadow-[0_0_32px_rgba(184,151,88,0.4)] transition-all duration-300 cursor-pointer ${className}`}
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <path
        d="M12 1c.8 6.8 2.4 9.2 9.2 10-6.8.8-8.4 3.2-9.2 10-.8-6.8-2.4-9.2-9.2-10C9.6 10.2 11.2 7.8 12 1z"
        fill="#F0DFA8"
      />
    </svg>
    {label}
  </button>
);
