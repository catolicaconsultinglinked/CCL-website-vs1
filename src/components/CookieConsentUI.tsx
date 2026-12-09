import { useEffect, useState, type MouseEvent } from 'react';
import type { Language } from '../context/LanguageContext';

type CookieConsentUIProps = {
  lang: Language;
  showBanner: boolean;
  preferencesOpen: boolean;
  currentAnalyticsConsent: boolean;
  onAcceptAll: () => void;
  onRejectNonEssential: () => void;
  onSavePreferences: (analytics: boolean) => void;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onOpenCookiePolicy: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export function CookieConsentUI({
  lang,
  showBanner,
  preferencesOpen,
  currentAnalyticsConsent,
  onAcceptAll,
  onRejectNonEssential,
  onSavePreferences,
  onOpenPreferences,
  onClosePreferences,
  onOpenCookiePolicy,
}: CookieConsentUIProps) {
  const isPt = lang === 'pt';
  const [draftAnalytics, setDraftAnalytics] = useState<boolean>(
    currentAnalyticsConsent
  );

  // Sync toggle state whenever the preferences panel opens
  useEffect(() => {
    if (preferencesOpen) {
      setDraftAnalytics(currentAnalyticsConsent);
    }
  }, [preferencesOpen, currentAnalyticsConsent]);

  // Close preferences panel on Escape key
  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClosePreferences();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preferencesOpen, onClosePreferences]);

  return (
    <>
      {/* Bottom Cookie Consent Banner (non-blocking white card) */}
      {showBanner && !preferencesOpen && (
        <aside
          role="region"
          aria-label={isPt ? 'Aviso de cookies' : 'Cookie consent'}
          className="fixed bottom-0 inset-x-0 sm:bottom-5 sm:inset-x-5 z-50 pointer-events-none"
        >
          <div className="pointer-events-auto w-full sm:max-w-3xl sm:mx-auto bg-white text-[#053B5A] rounded-t-2xl sm:rounded-2xl border border-[#053B5A]/12 shadow-[0_-12px_36px_-10px_rgba(5,59,90,0.18)] sm:shadow-[0_20px_56px_-12px_rgba(5,59,90,0.22)] px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-col gap-4">
              <p className="text-sm leading-relaxed text-[#053B5A]/90">
                {isPt
                  ? 'Utilizamos cookies essenciais para o funcionamento do site e, com o seu consentimento, cookies de análise para perceber como é utilizado. Pode alterar a sua escolha a qualquer momento.'
                  : 'We use essential cookies to make this website work and, with your consent, analytics cookies to understand how it is used. You can change your choice at any time.'}{' '}
                <a
                  href="#cookie-policy"
                  onClick={onOpenCookiePolicy}
                  className="font-semibold text-[#3FA796] underline underline-offset-4 decoration-[#3FA796]/50 hover:text-[#053B5A] hover:decoration-[#053B5A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPt ? 'Política de Cookies' : 'Cookie Policy'}
                </a>
                .
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onAcceptAll}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#07486D] active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] focus-visible:ring-offset-2"
                >
                  {isPt ? 'Aceitar todos' : 'Accept all'}
                </button>

                <button
                  type="button"
                  onClick={onRejectNonEssential}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border-[1.5px] border-[#053B5A] bg-white text-[#053B5A] text-sm font-semibold tracking-wide hover:bg-[#053B5A]/5 active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] focus-visible:ring-offset-2"
                >
                  {isPt ? 'Rejeitar não essenciais' : 'Reject non-essential'}
                </button>

                <button
                  type="button"
                  onClick={onOpenPreferences}
                  className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-full text-sm font-semibold text-[#053B5A] underline underline-offset-4 decoration-[#053B5A]/45 hover:text-[#3FA796] hover:decoration-[#3FA796] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] focus-visible:ring-offset-2"
                >
                  {isPt ? 'Preferências' : 'Preferences'}
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Preferences Panel */}
      {preferencesOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-5 bg-[#053B5A]/45 backdrop-blur-[2px]"
          onClick={onClosePreferences}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-preferences-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-white text-[#053B5A] rounded-t-2xl sm:rounded-2xl border border-[#053B5A]/12 shadow-[0_24px_64px_-12px_rgba(5,59,90,0.32)] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-4 border-b border-slate-100">
              <h2
                id="cookie-preferences-title"
                className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {isPt ? 'Definições de Cookies' : 'Cookie Preferences'}
              </h2>
              <button
                type="button"
                onClick={onClosePreferences}
                aria-label={isPt ? 'Fechar definições de cookies' : 'Close cookie preferences'}
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-[#053B5A] hover:bg-slate-100 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796]"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              {/* Essential Category (always on, disabled) */}
              <div className="rounded-xl border border-slate-200 bg-[#F2F6F8]/60 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3
                        className="text-sm sm:text-base font-bold text-[#053B5A]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {isPt ? 'Essenciais' : 'Essential'}
                      </h3>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3FA796]">
                        {isPt ? 'Sempre ativos' : 'Always on'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {isPt
                        ? 'Necessários para o funcionamento do site. Guardam a sua preferência de idioma e esta escolha de cookies.'
                        : 'Required for the website to work properly. Remembers your language preference and this cookie choice.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label={isPt ? 'Cookies essenciais (sempre ativos)' : 'Essential cookies (always on)'}
                    disabled
                    className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-[#3FA796]/65 cursor-not-allowed mt-0.5"
                  >
                    <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white shadow-xs" />
                  </button>
                </div>
              </div>

              {/* Analytics Category (off by default, toggleable) */}
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3
                      id="cookie-analytics-label"
                      className="text-sm sm:text-base font-bold text-[#053B5A]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {isPt ? 'Análise' : 'Analytics'}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {isPt
                        ? 'Google Analytics — ajuda-nos a perceber como os visitantes utilizam o site para podermos melhorá-lo.'
                        : 'Google Analytics — helps us understand how visitors use the site so we can improve it.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftAnalytics}
                    aria-labelledby="cookie-analytics-label"
                    onClick={() => setDraftAnalytics((prev) => !prev)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer mt-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] focus-visible:ring-offset-2 ${
                      draftAnalytics ? 'bg-[#3FA796]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-[translate,transform] duration-200 ${
                        draftAnalytics ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 bg-[#F2F6F8]/60 border-t border-slate-100">
              <a
                href="#cookie-policy"
                onClick={(e) => {
                  onClosePreferences();
                  onOpenCookiePolicy(e);
                }}
                className="text-center sm:text-left text-xs sm:text-sm font-semibold text-[#053B5A]/80 underline underline-offset-4 decoration-[#053B5A]/35 hover:text-[#3FA796] hover:decoration-[#3FA796] transition-colors cursor-pointer"
              >
                {isPt ? 'Ler Política de Cookies' : 'Read Cookie Policy'}
              </a>

              <button
                type="button"
                onClick={() => onSavePreferences(draftAnalytics)}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#3FA796] active:scale-[0.98] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] focus-visible:ring-offset-2"
              >
                {isPt ? 'Guardar preferências' : 'Save preferences'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
