declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

let initialized = false;
let measurementId: string | undefined;

/**
 * Loads Google Analytics 4 (gtag) once. Call only after the user accepts analytics.
 * Set `VITE_GA_MEASUREMENT_ID` (e.g. G-XXXXXXXXXX) in `.env` for production.
 */
export function loadGoogleAnalytics(): void {
  // Backwards-compatible export: we keep the old name but now it means "initialize GA with consent mode default denied".
  initGoogleAnalytics();
}

export function initGoogleAnalytics(): void {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || typeof id !== 'string') return;
  if (initialized) return;

  measurementId = id;

  // If the GA snippet is already present in the HTML, don't inject again.
  // (We still set consent defaults + update calls from the cookie banner.)
  const gaScriptPresent = document.querySelector(
    'script[src*="googletagmanager.com/gtag/js"]',
  );
  const gtagPresent = typeof window.gtag === 'function';

  if (gaScriptPresent || gtagPresent) {
    initialized = true;
    window.gtag?.('consent', 'default', { analytics_storage: 'denied' });
    return;
  }

  initialized = true;

  // Setup gtag() command queue before loading the script.
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };

  // Consent Mode: keep analytics blocked until user accepts.
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
  });

  window.gtag('js', new Date());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  // Configure GA. Consent mode will prevent storage until we update it.
  window.gtag('config', id, { anonymize_ip: true });
}

export function updateGoogleAnalyticsConsent(analyticsAllowed: boolean): void {
  if (!initialized) initGoogleAnalytics();
  if (!measurementId) return;

  window.gtag?.('consent', 'update', {
    analytics_storage: analyticsAllowed ? 'granted' : 'denied',
  });
}

export {};
