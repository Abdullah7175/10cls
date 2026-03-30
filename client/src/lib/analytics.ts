declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

let loaded = false;

/**
 * Loads Google Analytics 4 (gtag) once. Call only after the user accepts analytics.
 * Set `VITE_GA_MEASUREMENT_ID` (e.g. G-XXXXXXXXXX) in `.env` for production.
 */
export function loadGoogleAnalytics(): void {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || typeof id !== 'string') return;
  if (loaded) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  loaded = true;
}

export {};
