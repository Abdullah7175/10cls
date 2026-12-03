declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

let initialized = false;
let measurementId: string | undefined;

/**
 * Loads Google Analytics 4 only when analytics consent is granted.
 * Set `VITE_GA_MEASUREMENT_ID` (e.g. G-XXXXXXXXXX) in `.env` for production.
 */
export function loadGoogleAnalytics(): void {
  initGoogleAnalytics(true);
}

export function initGoogleAnalytics(forceLoad = false): void {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || typeof id !== 'string' || id.includes('%VITE_')) return;

  measurementId = id;

  if (!forceLoad && !initialized) {
    // Do not contact Google until consent is granted.
    return;
  }

  if (initialized) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
  });
  window.gtag('js', new Date());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  window.gtag('config', id, { anonymize_ip: true });
}

export function updateGoogleAnalyticsConsent(analyticsAllowed: boolean): void {
  if (analyticsAllowed) {
    initGoogleAnalytics(true);
  }

  if (!measurementId || typeof window.gtag !== 'function') return;

  window.gtag('consent', 'update', {
    analytics_storage: analyticsAllowed ? 'granted' : 'denied',
  });
}

export {};
