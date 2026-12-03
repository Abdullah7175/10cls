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
import { updateGoogleAnalyticsConsent } from '@/lib/analytics';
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
    // Load GA only after explicit analytics consent.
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
            'fixed bottom-0 left-0 right-0 z-[40] border-t border-white/10 bg-[#05070a]/95 backdrop-blur-xl',
            'animate-in fade-in-0 slide-in-from-bottom-2 duration-300',
          )}
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-[1400px] px-5 py-5 md:px-8">
            <h2 className="font-display text-lg font-bold text-foreground mb-2">
              Cookie settings
            </h2>
            <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              We collect and process data on this site to understand how it is used. You can accept all,
              decline all, or manage preferences. See our{' '}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              {' '}and{' '}
              <Link href="/cookies" className="text-primary hover:underline">
                Cookie Policy
              </Link>
              .
            </p>

            <div className="mb-4">
              <p className="text-sm font-medium text-foreground">Analytics</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Anonymous usage data to improve the site (e.g. page views).
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" className="btn-heat rounded-sm font-display uppercase tracking-[0.12em]" onClick={acceptAll}>
                  Accept all
                </Button>
                <Button type="button" size="sm" variant="outline" className="rounded-sm font-display uppercase tracking-[0.12em]" onClick={declineAll}>
                  Decline all
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="rounded-sm font-display uppercase tracking-[0.12em]"
                  onClick={openPreferences}
                >
                  Manage preferences
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/privacy">
                  <Button type="button" size="sm" variant="ghost" className="rounded-sm font-mono text-xs uppercase tracking-[0.14em]">
                    Privacy Policy
                  </Button>
                </Link>
                <Link href="/terms">
                  <Button type="button" size="sm" variant="ghost" className="rounded-sm font-mono text-xs uppercase tracking-[0.14em]">
                    Terms of Service
                  </Button>
                </Link>
                <Link href="/gdpr">
                  <Button type="button" size="sm" variant="ghost" className="rounded-sm font-mono text-xs uppercase tracking-[0.14em]">
                    GDPR
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-sm border-white/10 bg-[#070a0f] sm:mx-auto sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="text-left font-display text-xl font-bold">Cookie settings</SheetTitle>
            <SheetDescription className="text-left text-muted-foreground">
              Choose whether we may use analytics cookies. You can change this anytime via Cookie
              settings in the footer.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-4 py-6">
            <div className="flex items-center justify-between gap-4 rounded-sm border border-white/10 p-4">
              <div className="space-y-1">
                <Label htmlFor="analytics-switch" className="text-base text-foreground">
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

          <SheetFooter className="flex-col gap-2 sm:flex-row">
            <Button type="button" className="btn-heat w-full rounded-sm font-display uppercase tracking-[0.12em] sm:w-auto" onClick={saveDetails}>
              Save preferences
            </Button>
            <Link href="/cookies" className="w-full sm:w-auto">
              <Button type="button" variant="outline" className="w-full rounded-sm font-display uppercase tracking-[0.12em]">
                Cookie Policy
              </Button>
            </Link>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </CookieConsentContext.Provider>
  );
}
