import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

// Service Worker : web/PWA uniquement. Dans la WebView Capacitor, les assets
// sont deja embarques dans l'APK ; un SW qui precache ~10 Mo et intercepte la
// navigation peut laisser un ecran noir (constate sur l'APK 1.9.4).
// En natif, on desenregistre aussi tout SW herite d'une version precedente.
const capacitor = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } })
  .Capacitor;
const isNative = capacitor?.isNativePlatform?.() === true;

if (isNative) {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => registrations.forEach((r) => r.unregister()))
      .catch(() => undefined);
  }
  if ('caches' in window) {
    caches
      .keys()
      .then((keys) => keys.forEach((k) => caches.delete(k)))
      .catch(() => undefined);
  }
} else {
  registerSW({ immediate: true });
}

createRoot(document.getElementById('root')!).render(<App />);
