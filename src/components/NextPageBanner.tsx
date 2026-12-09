import type { MouseEvent } from 'react';
import type { Language } from '../context/LanguageContext';

export type PageId = 'home' | 'about' | 'services' | 'clients' | 'team' | 'contact';

type NextPageConfig = {
  id: PageId;
  href: string;
  labelEn: string;
  labelPt: string;
};

const NEXT_PAGE_MAP: Record<PageId, NextPageConfig> = {
  home: {
    id: 'about',
    href: '#about',
    labelEn: 'About Us',
    labelPt: 'Sobre Nós',
  },
  about: {
    id: 'services',
    href: '#services',
    labelEn: 'Services',
    labelPt: 'Serviços',
  },
  services: {
    id: 'team',
    href: '#team',
    labelEn: 'Team',
    labelPt: 'Equipa',
  },
  clients: {
    id: 'team',
    href: '#team',
    labelEn: 'Team',
    labelPt: 'Equipa',
  },
  team: {
    id: 'contact',
    href: '#contact',
    labelEn: 'Contact Us',
    labelPt: 'Contacte-nos',
  },
  contact: {
    id: 'home',
    href: '/',
    labelEn: 'Back to Home',
    labelPt: 'Voltar ao Início',
  },
};

export type NextPageOverride = {
  href: string;
  labelEn: string;
  labelPt: string;
  onClick: (e: MouseEvent<HTMLAnchorElement>) => void;
};

type NextPageBannerProps = {
  currentPage: PageId;
  lang: Language;
  onNavigate: (targetId: PageId, e: MouseEvent<HTMLAnchorElement>) => void;
  override?: NextPageOverride;
  previous?: NextPageOverride;
  splitLayout?: boolean;
};

export function NextPageBanner({
  currentPage,
  lang,
  onNavigate,
  override,
  previous,
  splitLayout = false,
}: NextPageBannerProps) {
  const next = NEXT_PAGE_MAP[currentPage];
  const prevEyebrow = lang === 'pt' ? 'ANTERIOR' : 'PREVIOUS';
  const nextEyebrow = lang === 'pt' ? 'SEGUINTE' : 'NEXT';
  const href = override ? override.href : next.href;
  const title = override
    ? lang === 'pt'
      ? override.labelPt
      : override.labelEn
    : lang === 'pt'
      ? next.labelPt
      : next.labelEn;

  if (splitLayout || previous) {
    const prevTitle = previous
      ? lang === 'pt'
        ? previous.labelPt
        : previous.labelEn
      : null;

    return (
      <nav
        aria-label={
          lang === 'pt' ? 'Navegação entre perfis' : 'Profile navigation'
        }
        className="w-full bg-white border-t border-[#E6EBF0] px-4 sm:px-6 py-6 sm:py-[34px]"
      >
        <div className="max-w-5xl mx-auto flex justify-between items-center gap-3 sm:gap-8">
          {previous && prevTitle ? (
            <a
              href={previous.href}
              onClick={previous.onClick}
              className="group inline-flex items-center gap-2.5 sm:gap-4 text-left min-w-0 max-w-[48%] cursor-pointer rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796]"
            >
              <span
                aria-hidden="true"
                className="w-9 h-9 sm:w-[52px] sm:h-[52px] shrink-0 rounded-full bg-[#053B5A] text-white flex items-center justify-center transition-colors duration-200 group-hover:bg-[#3FA796]"
              >
                <span className="text-[18px] sm:text-[22px] leading-none select-none transition-[translate,transform] duration-200 group-hover:-translate-x-[5px]">
                  ←
                </span>
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] sm:text-[12px] leading-none font-semibold tracking-[0.18em] uppercase text-[#3FA796]">
                  {prevEyebrow}
                </span>
                <span className="mt-1.5 block font-display font-extrabold text-[13px] sm:text-[19px] lg:text-[22px] leading-snug text-[#053B5A] group-hover:text-[#3FA796] transition-colors text-balance">
                  {prevTitle}
                </span>
              </span>
            </a>
          ) : null}

          <a
            href={href}
            onClick={(e) => (override ? override.onClick(e) : onNavigate(next.id, e))}
            className={`group ml-auto inline-flex items-center justify-end gap-2.5 sm:gap-4 text-right min-w-0 cursor-pointer rounded-xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3FA796] ${
              previous ? 'max-w-[48%]' : ''
            }`}
          >
            <span className="min-w-0">
              <span className="block text-[10px] sm:text-[12px] leading-none font-semibold tracking-[0.18em] uppercase text-[#3FA796]">
                {nextEyebrow}
              </span>
              <span className="mt-1.5 block font-display font-extrabold text-[13px] sm:text-[19px] lg:text-[22px] leading-snug text-[#053B5A] group-hover:text-[#3FA796] transition-colors text-balance">
                {title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="w-9 h-9 sm:w-[52px] sm:h-[52px] shrink-0 rounded-full bg-[#053B5A] text-white flex items-center justify-center transition-colors duration-200 group-hover:bg-[#3FA796]"
            >
              <span className="text-[18px] sm:text-[22px] leading-none select-none transition-[translate,transform] duration-200 group-hover:translate-x-[5px]">
                →
              </span>
            </span>
          </a>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={lang === 'pt' ? 'Página seguinte' : 'Next page'}
      className="w-full"
    >
      <a
        href={href}
        onClick={(e) => (override ? override.onClick(e) : onNavigate(next.id, e))}
        className="group block w-full bg-white border-t border-[#E6EBF0] px-6 py-[34px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3FA796]"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-6">
          <div className="min-w-0">
            <span className="block text-[12px] leading-none font-semibold tracking-[0.2em] uppercase text-[#3FA796]">
              {nextEyebrow}
            </span>
            <span className="mt-2 block font-display font-extrabold text-[22px] sm:text-[30px] leading-tight text-[#053B5A]">
              {title}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="w-[58px] h-[58px] shrink-0 rounded-full bg-[#053B5A] text-white flex items-center justify-center transition-colors duration-200 group-hover:bg-[#3FA796]"
          >
            <span className="text-[24px] leading-none select-none transition-[translate,transform] duration-200 group-hover:translate-x-[6px]">
              →
            </span>
          </span>
        </div>
      </a>
    </nav>
  );
}
