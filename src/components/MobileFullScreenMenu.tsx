import { useEffect, type CSSProperties, type MouseEvent } from 'react';
import type { Language } from '../context/LanguageContext';
import type { PageId } from './NextPageBanner';

type MobileMenuLink = {
  id: Exclude<PageId, 'contact'>;
  href: string;
  labelEn: string;
  labelPt: string;
};

const MOBILE_MENU_LINKS: MobileMenuLink[] = [
  { id: 'home', href: '/', labelEn: 'Home', labelPt: 'Início' },
  { id: 'about', href: '#about', labelEn: 'About Us', labelPt: 'Sobre Nós' },
  { id: 'services', href: '#services', labelEn: 'Services', labelPt: 'Serviços' },
  { id: 'clients', href: '#clients', labelEn: 'Clients', labelPt: 'Clientes' },
  { id: 'team', href: '#team', labelEn: 'Team', labelPt: 'Equipa' },
];

type MobileFullScreenMenuProps = {
  isOpen: boolean;
  activeNav: PageId;
  lang: Language;
  onSetLang: (lang: Language) => void;
  onNavigate: (targetId: PageId, e: MouseEvent<HTMLAnchorElement>) => void;
  onClose: () => void;
};

function getStaggerStyle(index: number): CSSProperties {
  return {
    '--menu-delay': `${120 + index * 50}ms`,
  } as CSSProperties;
}

export function MobileFullScreenMenu({
  isOpen,
  activeNav,
  lang,
  onSetLang,
  onNavigate,
  onClose,
}: MobileFullScreenMenuProps) {
  // Lock page scrolling while the menu is open
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  // Close on Escape key and auto-close if resized to desktop breakpoint
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (targetId: PageId, e: MouseEvent<HTMLAnchorElement>) => {
    onNavigate(targetId, e);
    onClose();
  };

  const tabIndex = isOpen ? undefined : -1;

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal={isOpen ? true : undefined}
      aria-hidden={!isOpen}
      aria-label={lang === 'pt' ? 'Menu de navegação' : 'Navigation menu'}
      data-open={isOpen ? 'true' : 'false'}
      className="mobile-menu-overlay md:hidden fixed inset-0 z-[55] bg-[#053B5A] text-white overflow-y-auto overscroll-contain"
    >
      <div className="min-h-[100dvh] flex flex-col px-6 pt-[108px] pb-7">
        {/* Navigation Links: ~48px below header top row, staggered cascade */}
        <nav
          aria-label={lang === 'pt' ? 'Navegação principal' : 'Primary navigation'}
        >
          <ul className="flex flex-col">
            {MOBILE_MENU_LINKS.map((item, index) => {
              const isActive = activeNav === item.id;
              return (
                <li
                  key={item.id}
                  style={getStaggerStyle(index)}
                  className="mobile-menu-item border-b border-white/10"
                >
                  <a
                    href={item.href}
                    tabIndex={tabIndex}
                    onClick={(e) => handleLinkClick(item.id, e)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group flex items-center justify-between gap-4 py-3 font-display font-bold text-[30px] leading-[1.2] tracking-tight text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1] rounded ${
                      isActive
                        ? 'text-[#7FD1C1]'
                        : 'text-white hover:text-[#7FD1C1]'
                    }`}
                  >
                    <span>{lang === 'pt' ? item.labelPt : item.labelEn}</span>
                    <span
                      aria-hidden="true"
                      className={`text-[24px] leading-none select-none transition-opacity ${
                        isActive
                          ? 'text-[#7FD1C1] opacity-100'
                          : 'text-white opacity-35 group-hover:opacity-80'
                      }`}
                    >
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Section: Full-width Contact Us button + EN|PT & Socials row */}
        <div className="mt-auto pt-8">
          <div style={getStaggerStyle(5)} className="mobile-menu-item">
            <a
              href="#contact"
              tabIndex={tabIndex}
              onClick={(e) => handleLinkClick('contact', e)}
              aria-current={activeNav === 'contact' ? 'page' : undefined}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#3FA796] hover:bg-[#359384] active:scale-[0.99] text-white font-bold text-[17px] leading-none py-[17px] px-6 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#053B5A]"
            >
              {lang === 'pt' ? 'Contacte-nos' : 'Contact Us'}
            </a>
          </div>

          <div
            style={getStaggerStyle(6)}
            className="mobile-menu-item mt-5 flex items-center justify-between gap-4"
          >
            <div
              role="group"
              aria-label={lang === 'pt' ? 'Selecionar idioma' : 'Language switcher'}
              className="flex items-center gap-2 text-sm"
            >
              <button
                type="button"
                tabIndex={tabIndex}
                onClick={() => onSetLang('en')}
                aria-pressed={lang === 'en'}
                className={`py-1.5 px-1 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1] rounded ${
                  lang === 'en'
                    ? 'text-white font-bold'
                    : 'text-white/60 font-medium hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-white/35 select-none" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                tabIndex={tabIndex}
                onClick={() => onSetLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`py-1.5 px-1 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1] rounded ${
                  lang === 'pt'
                    ? 'text-white font-bold'
                    : 'text-white/60 font-medium hover:text-white'
                }`}
              >
                PT
              </button>
            </div>

            <div className="flex items-center gap-1 -mr-2">
              <a
                href="https://www.instagram.com/catolicaconsultinglinked"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={tabIndex}
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:text-[#7FD1C1] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/catolicaconsultinglinked"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={tabIndex}
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white hover:text-[#7FD1C1] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1]"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
