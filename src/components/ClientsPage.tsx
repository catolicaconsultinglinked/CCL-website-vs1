import type { MouseEvent } from 'react';
import { CLIENTS, type ClientRecord } from '../data/clients';
import { useLanguage, type Language } from '../context/LanguageContext';
import { CclEmblemSvg, ClientLogo } from './ClientLogos';

export type { Language };

const COPY: Record<
  Language,
  {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    cta: string;
    visitLabel: (name: string) => string;
  }
> = {
  en: {
    eyebrow: 'OUR CLIENTS',
    headingLine1: 'Trusted by Leading',
    headingLine2: 'Organizations.',
    cta: "LET'S TALK",
    visitLabel: (name) => `Visit ${name} official website`,
  },
  pt: {
    eyebrow: 'OS NOSSOS CLIENTES',
    headingLine1: 'A Confiança de',
    headingLine2: 'Organizações Líderes.',
    cta: 'FALE CONNOSCO',
    visitLabel: (name) => `Visitar o site oficial de ${name}`,
  },
};

function ClientOrbit({
  compact,
  visitLabel,
}: {
  compact: boolean;
  visitLabel: (name: string) => string;
}) {
  const width = compact ? 360 : 620;
  const height = compact ? 360 : 440;
  const cx = width / 2;
  const cy = height / 2;
  const ringRadius = compact ? 114 : 158;

  return (
    <div
      className="relative w-full mx-auto select-none"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {/* Minimalist subtle circular hairline ring */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx={cx}
          cy={cy}
          r={ringRadius}
          fill="none"
          stroke="rgba(5, 59, 90, 0.14)"
          strokeWidth="1"
        />
      </svg>

      {/* Authentic full-color CCL logo centered in the ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <CclEmblemSvg
          variant="color"
          className={
            compact
              ? 'w-12 h-12'
              : 'w-16 h-16 sm:w-[72px] sm:h-[72px]'
          }
        />
      </div>

      {/* 10 Real Client Logos — Direct Click to Official Website */}
      {CLIENTS.map((client: ClientRecord) => {
        const pos = compact ? client.mobile : client.desktop;
        return (
          <a
            key={client.id}
            href={client.website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={visitLabel(client.name)}
            style={{
              left: `${pos.xPercent}%`,
              top: `${pos.yPercent}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute group min-w-[44px] min-h-[44px] flex flex-col items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <span className="opacity-95 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:scale-105 transition-all duration-200 ease-out flex items-center justify-center">
              <ClientLogo id={client.id} compact={compact} />
            </span>

            {/* Minimalist hover/focus name + external link cue */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full mt-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium text-white opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 bg-[#053B5A] shadow-[0_6px_18px_-4px_rgba(5,59,90,0.28)] px-2 py-0.5 rounded"
            >
              <span>{client.name}</span>
              <svg
                className="w-3 h-3 text-[#2DD4BF] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </span>
          </a>
        );
      })}
    </div>
  );
}

export function ClientsPage({
  lang: langProp,
  onNavigateContact,
  embedded = false,
}: {
  lang?: Language;
  onNavigateContact?: (e: MouseEvent<HTMLAnchorElement>) => void;
  embedded?: boolean;
} = {}) {
  const { lang: contextLang } = useLanguage();
  const lang = langProp ?? contextLang;
  const t = COPY[lang];

  const Wrapper = embedded ? 'section' : 'main';
  const HeadingTag = embedded ? 'h2' : 'h1';

  return (
    <Wrapper
      id={embedded ? 'services-clients' : 'clients'}
      aria-label={embedded ? t.eyebrow : undefined}
      className={
        embedded
          ? 'relative z-10 w-full bg-[#F2F6F8] text-[#053B5A] flex flex-col border-t border-[#053B5A]/10'
          : 'flex-1 bg-[#F2F6F8] text-[#053B5A] flex flex-col min-h-[calc(100svh-68px)]'
      }
    >
      {/* Editorial Header Banner matching About Us CCL navy hero */}
      <header className="w-full bg-[#053B5A] text-white text-center px-6 py-5 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
            {t.eyebrow}
          </p>
          <HeadingTag
            className="mt-2 text-[26px] leading-[1.15] sm:text-4xl sm:leading-[1.12] font-extrabold tracking-tight text-white text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.headingLine1}
            <br />
            {t.headingLine2}
          </HeadingTag>
        </div>
      </header>

      <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-12">
        {/* Minimalist Circular Client Constellation on White Surface with About Us Soft Navy Shadow */}
        <section
          aria-label={
            lang === 'pt'
              ? 'Organizações Clientes da CCL'
              : 'CCL Client Organizations'
          }
          className="w-full mb-5 sm:mb-10 rounded-2xl bg-white px-2 py-3 sm:px-6 sm:py-6 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.14)]"
        >
          {/* Desktop & Tablet */}
          <div className="hidden sm:block max-w-[620px] mx-auto">
            <ClientOrbit compact={false} visitLabel={t.visitLabel} />
          </div>

          {/* Mobile (Same clean circular layout, balanced for 1 screen) */}
          <div className="block sm:hidden max-w-[390px] mx-auto">
            <ClientOrbit compact={true} visitLabel={t.visitLabel} />
          </div>
        </section>

        {/* CTA Button matching CCL navy pill palette */}
        <div>
          <a
            href="#contact"
            onClick={onNavigateContact}
            className="inline-flex items-center gap-2 rounded-full bg-[#053B5A] px-8 py-3 min-h-[44px] text-xs font-semibold tracking-[0.16em] uppercase text-white shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] hover:bg-[#0D9488] active:scale-[0.98] transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
          >
            <span>{t.cta}</span>
            <svg
              className="w-3.5 h-3.5 text-[#2DD4BF]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </Wrapper>
  );
}
