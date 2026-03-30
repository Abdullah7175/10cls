import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { initGoogleAnalytics, updateGoogleAnalyticsConsent } from '@/lib/analytics';
import { getConsent, setConsent, type ConsentState } from '@/lib/cookie-consent';
import { cn } from '@/lib/utils';

type CookieConsentContextValue = {
  openPreferences: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return ctx;
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsentState] = useState<ConsentState | null>(() => getConsent());
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    initGoogleAnalytics();
    if (consent?.analytics === true) updateGoogleAnalyticsConsent(true);
    if (consent?.analytics === false) updateGoogleAnalyticsConsent(false);
  }, [consent]);

  const applyConsent = useCallback((next: ConsentState) => {
    setConsentState(next);
    setConsent(next);
    updateGoogleAnalyticsConsent(next.analytics);
  }, []);

  const acceptAll = useCallback(() => {
    applyConsent({ analytics: true });
  }, [applyConsent]);

  const declineAll = useCallback(() => {
    applyConsent({ analytics: false });
  }, [applyConsent]);

  const openPreferences = useCallback(() => {
    setAnalyticsEnabled(consent?.analytics ?? false);
    setDetailsOpen(true);
  }, [consent]);

  const saveDetails = useCallback(() => {
    applyConsent({ analytics: analyticsEnabled });
    setDetailsOpen(false);
  }, [analyticsEnabled, applyConsent]);

  // Prevent stacking issues: when the details sheet is open, hide the banner behind it.
  const showBanner = consent === null && !detailsOpen;

  const value = useMemo(() => ({ openPreferences }), [openPreferences]);

  return (
    <CookieConsentContext.Provider value={value}>
      {children}

      {showBanner ? (
        <div
          className={cn(
            // Keep below the Sheet overlay (Radix uses z-50 for overlay).
            'fixed bottom-0 left-0 right-0 z-[40] border-t border-primary/20 bg-background/95 backdrop-blur-md shadow-lg',
            'animate-in fade-in-0 slide-in-from-bottom-2 duration-300',
          )}
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="max-w-5xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
            <p className="text-xs font-mono uppercase tracking-wider text-primary mb-2">English</p>
            <h2 className="font-mono text-lg font-semibold text-foreground mb-2">
              Privacy on this site
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-3xl">
              We collect and process your data on this site to better understand how it is used. You
              can give your consent to all or selected purposes, or you can decline them all. For
              more information, see our{' '}
              <Link href="/privacy" className="text-primary hover:underline">
                privacy policy
              </Link>
              .
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <p className="text-sm font-medium text-foreground">Analytics</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Anonymous usage data to improve the site (e.g. page views).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" className="font-mono" onClick={acceptAll}>
                  Accept all
                </Button>
                <Button type="button" size="sm" variant="outline" className="font-mono" onClick={declineAll}>
                  Decline all
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="font-mono"
                  onClick={openPreferences}
                >
                  Consent details
                </Button>
              </div>
              <Link href="/privacy">
                <Button type="button" size="sm" variant="ghost" className="font-mono w-full sm:w-auto">
                  Privacy policy
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}

      <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto sm:max-w-lg sm:mx-auto rounded-t-xl">
          <SheetHeader>
            <SheetTitle className="font-mono text-left">Consent details</SheetTitle>
            <SheetDescription className="text-left">
              Choose whether we may use analytics cookies. You can change this anytime via Cookie
              settings in the footer.
            </SheetDescription>
          </SheetHeader>

          <div className="py-6 space-y-4">
            <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-4">
              <div className="space-y-1">
                <Label htmlFor="analytics-switch" className="text-base">
                  Analytics
                </Label>
                <p className="text-xs text-muted-foreground">
                  Helps us understand traffic and improve the site (Google Analytics).
                </p>
              </div>
              <Switch
                id="analytics-switch"
                checked={analyticsEnabled}
                onCheckedChange={setAnalyticsEnabled}
              />
            </div>
          </div>

          <SheetFooter className="flex-col sm:flex-row gap-2">
            <Button type="button" className="font-mono w-full sm:w-auto" onClick={saveDetails}>
              Save preferences
            </Button>
            <Link href="/privacy" className="w-full sm:w-auto">
              <Button type="button" variant="outline" className="font-mono w-full">
                Privacy policy
              </Button>
            </Link>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </CookieConsentContext.Provider>
  );
}
