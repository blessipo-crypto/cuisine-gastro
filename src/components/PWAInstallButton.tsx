import React, { useState } from 'react';
import { Download, Smartphone, Check, X, Share, ExternalLink } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  externalOpen?: boolean;
  onExternalClose?: () => void;
}

// Distribution signée : les APK/AAB vivent dans les GitHub Releases du
// projet, plus dans public/downloads (anciens artefacts retirés en 1.9.0).
const RELEASES_URL = 'https://github.com/blessipo-crypto/cuisine-gastro/releases/latest';

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  externalOpen,
  onExternalClose,
}) => {
  const { isInstalled, isInstallable, isIOS, install } = usePWAInstall();
  const [internalOpen, setInternalOpen] = useState(false);
  const showModal = Boolean(externalOpen || internalOpen);
  const closeModal = () => {
    setInternalOpen(false);
    if (onExternalClose) onExternalClose();
  };
  const handleInstallDirect = async () => {
    if (isInstallable) await install();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setInternalOpen(true)}
        className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center gap-2 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FAF9F6] bg-[#9E1B24] hover:bg-[#141413] border border-[#9E1B24] rounded-sm transition-all duration-300 ease-out whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        title="Télécharger l'APK Android signé ou installer l'application"
      >
        <Download className="w-4 h-4 text-[#FAF9F6]" strokeWidth={1.5} aria-hidden="true" />
        <span className="hidden sm:inline">Télécharger / APK</span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-[#141413]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overscroll-contain"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label="Télécharger l'application Android ou l'installer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto overscroll-contain bg-[#FAF9F6] border border-[#E5E2DC] p-5 sm:p-8 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#B89758]">
                  Android signé · Installation directe
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#141413] mt-1">
                  Obtenir l’application
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fermer"
                className="min-w-[48px] min-h-[48px] border border-[#E5E2DC] bg-white hover:bg-[#141413] hover:text-[#FAF9F6] text-[#5C5B57] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.35} aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 text-base text-[#141413] leading-[1.5]">
              <div className="p-5 bg-white border-2 border-[#B89758] space-y-3 shadow-xs">
                <p className="font-semibold text-lg text-[#141413]">
                  1. APK Android signé (dernière version)
                </p>
                <p className="text-sm text-[#5C5B57] leading-relaxed">
                  L’APK signé et l’AAB sont publiés dans les <strong>GitHub Releases</strong> du
                  projet. Téléchargez le fichier <code className="font-mono text-xs">.apk</code>{' '}
                  de la dernière version, puis ouvrez-le sur votre téléphone Android pour
                  l’installer ou le mettre à jour.
                </p>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-2.5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold bg-[#9E1B24] hover:bg-[#141413] text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>Ouvrir la dernière Release</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-4 sm:p-5 bg-white border border-[#E5E2DC] space-y-2">
                <div className="flex items-start gap-3.5">
                  <Smartphone
                    className="w-5 h-5 text-[#B89758] shrink-0 mt-0.5"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-[#141413]">
                        2. Installer directement sur l’écran d’accueil Android / PC (PWA)
                      </p>
                      {isInstalled && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#B89758] font-medium">
                          <Check className="w-3.5 h-3.5" /> Installée
                        </span>
                      )}
                    </div>
                    {isInstallable ? (
                      <button
                        type="button"
                        onClick={handleInstallDirect}
                        className="mt-2 min-h-[48px] px-4 py-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium bg-[#9E1B24] text-[#FAF9F6] cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Installer l’icône sur cet appareil</span>
                      </button>
                    ) : isIOS ? (
                      <p className="text-sm text-[#5C5B57] mt-1">
                        Sur iPhone (Safari) : appuyez sur <strong>Partager</strong>{' '}
                        <Share className="inline w-3.5 h-3.5 mx-0.5" /> puis{' '}
                        <strong>« Sur l’écran d’accueil »</strong>.
                      </p>
                    ) : (
                      <p className="text-sm text-[#5C5B57] mt-1">
                        Ouvrez l’application dans un nouvel onglet Chrome puis appuyez sur le menu{' '}
                        <strong>⋮</strong> → <strong>« Installer l’application »</strong>.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="min-h-[48px] px-6 py-2.5 text-xs uppercase tracking-[0.15em] font-medium bg-[#141413] hover:bg-[#9E1B24] text-[#FAF9F6] transition-colors cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
