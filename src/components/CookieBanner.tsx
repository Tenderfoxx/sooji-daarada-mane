import { useEffect, useState } from 'react';
import { Check, Cookie, SlidersHorizontal, X } from 'lucide-react';

export interface CookiePreferences {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  decidedAt: string;
}

const COOKIE_NAME = 'sdm_cookie_consent';
const STORAGE_KEY = 'sdm_cookie_consent_v1';

function readSavedConsent(): CookiePreferences | null {
  try {
    // Check real browser cookie first
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${COOKIE_NAME}=`));
    if (match) {
      const raw = decodeURIComponent(match.split('=').slice(1).join('='));
      const parsed = JSON.parse(raw);
      if (parsed && parsed.essential === true) return parsed as CookiePreferences;
    }
    // Fallback mirror in localStorage
    const ls = localStorage.getItem(STORAGE_KEY);
    if (ls) {
      const parsed = JSON.parse(ls);
      if (parsed && parsed.essential === true) return parsed as CookiePreferences;
    }
  } catch {
    // Ignore malformed cookie
  }
  return null;
}

function persistConsent(prefs: CookiePreferences) {
  const encoded = encodeURIComponent(JSON.stringify(prefs));
  const oneYear = 60 * 60 * 24 * 365;
  document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${oneYear}; path=/; SameSite=Lax`;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

interface CookieBannerProps {
  forceOpen?: boolean;
  hasBagBar?: boolean;
  hiddenByOverlay?: boolean;
  onCloseForce?: () => void;
}

export function CookieBanner({
  forceOpen = false,
  hasBagBar = false,
  hiddenByOverlay = false,
  onCloseForce,
}: CookieBannerProps) {
  const [saved, setSaved] = useState<CookiePreferences | null>(() => readSavedConsent());
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [prefToggle, setPrefToggle] = useState(saved?.preferences ?? true);
  const [analyticsToggle, setAnalyticsToggle] = useState(saved?.analytics ?? true);

  // Subtle editorial entrance after first paint if not yet decided
  useEffect(() => {
    if (saved) return;
    const id = window.setTimeout(() => setVisible(true), 650);
    return () => window.clearTimeout(id);
  }, [saved]);

  useEffect(() => {
    if (forceOpen) {
      setPrefToggle(saved?.preferences ?? true);
      setAnalyticsToggle(saved?.analytics ?? true);
      setCustomizing(true);
      setVisible(true);
    }
  }, [forceOpen, saved]);

  const shouldRender = (forceOpen || (!saved && visible)) && !hiddenByOverlay;
  if (!shouldRender) return null;

  const commit = (preferences: boolean, analytics: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      preferences,
      analytics,
      decidedAt: new Date().toISOString(),
    };
    persistConsent(next);
    setSaved(next);
    setVisible(false);
    setCustomizing(false);
    onCloseForce?.();
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie preferences"
      className={`fixed inset-x-3.5 sm:inset-x-auto sm:left-6 sm:w-[400px] z-50 bg-[#FCFBFA]/98 backdrop-blur-xl text-[#141413] border border-[#141413]/20 shadow-[0_28px_64px_-18px_rgba(20,20,19,0.34)] animate-modal-reveal ${
        hasBagBar ? 'bottom-[88px] sm:bottom-6' : 'bottom-3.5 sm:bottom-6'
      }`}
    >
      <div className="p-5 sm:p-6">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 bg-[#141413] text-[#F8F7F4] flex items-center justify-center shrink-0">
              <Cookie className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <h3 className="font-editorial text-xl text-[#141413] leading-tight">
              Cookies &amp; Privacy
            </h3>
          </div>

          {forceOpen && (
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setCustomizing(false);
                onCloseForce?.();
              }}
              aria-label="Close cookie preferences"
              className="w-8 h-8 -mr-1 -mt-1 flex items-center justify-center text-[#54524E] hover:text-[#141413] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="mt-3 text-xs sm:text-[13px] text-[#54524E] leading-[1.7] font-light">
          We use cookies to keep your shopping bag saved, remember your wishlist, and make browsing
          smoother on every visit.
        </p>

        {/* Expandable Luxury Toggle Panel */}
        {customizing && (
          <div className="mt-4 pt-4 border-t border-[#E6E3DD] space-y-3 text-xs">
            <div className="flex items-center justify-between gap-3 p-3 bg-[#F1EFE9] border border-[#E6E3DD]">
              <div>
                <p className="font-semibold text-[#141413]">Essential Cookies</p>
                <p className="text-[#6E6B66] mt-0.5">Required for bag &amp; site navigation</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#141413] shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                Always On
              </span>
            </div>

            <label className="flex items-center justify-between gap-3 p-3 bg-[#F8F7F4] border border-[#E6E3DD] cursor-pointer">
              <div>
                <p className="font-semibold text-[#141413]">Saved Preferences</p>
                <p className="text-[#6E6B66] mt-0.5">Keeps your wishlist &amp; browsing choices</p>
              </div>
              <input
                type="checkbox"
                checked={prefToggle}
                onChange={(e) => setPrefToggle(e.target.checked)}
                className="sr-only peer"
              />
              <span className="relative w-10 h-[22px] bg-[#D4D0C8] peer-checked:bg-[#141413] transition-colors shrink-0 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-[18px] after:h-[18px] after:bg-[#FCFBFA] after:transition-transform peer-checked:after:translate-x-[18px]" />
            </label>

            <label className="flex items-center justify-between gap-3 p-3 bg-[#F8F7F4] border border-[#E6E3DD] cursor-pointer">
              <div>
                <p className="font-semibold text-[#141413]">Site Insights</p>
                <p className="text-[#6E6B66] mt-0.5">Helps us improve our collections</p>
              </div>
              <input
                type="checkbox"
                checked={analyticsToggle}
                onChange={(e) => setAnalyticsToggle(e.target.checked)}
                className="sr-only peer"
              />
              <span className="relative w-10 h-[22px] bg-[#D4D0C8] peer-checked:bg-[#141413] transition-colors shrink-0 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-[18px] after:h-[18px] after:bg-[#FCFBFA] after:transition-transform peer-checked:after:translate-x-[18px]" />
            </label>
          </div>
        )}

        {/* Action Row */}
        <div className="mt-5 flex flex-col gap-2.5">
          {customizing ? (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => commit(prefToggle, analyticsToggle)}
                className="tactile-btn py-3 px-4 border border-[#141413] text-[#141413] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#F1EFE9] cursor-pointer"
              >
                Save Choices
              </button>
              <button
                type="button"
                onClick={() => commit(true, true)}
                className="shop-now-cta tactile-btn relative overflow-hidden py-3 px-4 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                <span className="relative z-10">Accept All</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => commit(false, false)}
                className="tactile-btn py-3 px-3 border border-[#C8C4BC] hover:border-[#141413] text-[#141413] text-xs font-semibold uppercase tracking-[0.13em] cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => commit(true, true)}
                className="shop-now-cta tactile-btn relative overflow-hidden py-3 px-3 bg-[#141413] text-[#F8F7F4] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                <span className="relative z-10">Accept All</span>
              </button>
            </div>
          )}

          {!customizing && (
            <button
              type="button"
              onClick={() => setCustomizing(true)}
              className="mt-0.5 self-center inline-flex items-center gap-1.5 text-xs text-[#6E6B66] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3" strokeWidth={1.6} />
              <span>Customize Cookies</span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
