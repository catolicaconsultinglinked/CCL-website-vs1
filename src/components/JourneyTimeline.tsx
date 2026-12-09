import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export type JourneyMilestone = {
  year: string;
  title: string;
  titlePt: string;
  description: string;
  descriptionPt: string;
};

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2020',
    title: 'CCL is established',
    titlePt: 'Fundação da CCL',
    description:
      'Founded as a consulting club at Católica Lisbon, positioning itself as a Junior Initiative',
    descriptionPt:
      'Fundada como clube de consultoria na Católica Lisbon, posicionando-se como Júnior Iniciativa',
  },
  {
    year: '2022',
    title: 'Transition into Junior Enterprise',
    titlePt: 'Transição para Júnior Empresa',
    description:
      'First Junior Enterprise at Católica Lisbon, fastest transition from Junior Initiative to Junior Enterprise',
    descriptionPt:
      'Primeira Júnior Empresa da Católica Lisbon, com a transição mais rápida de Júnior Iniciativa para Júnior Empresa',
  },
  {
    year: '2024',
    title: 'Nominated "Most Promising Junior Enterprise"',
    titlePt: 'Nomeada "Júnior Empresa Mais Promissora"',
    description: 'Recognized at the jeniAL awards',
    descriptionPt: 'Reconhecida nos prémios jeniAL',
  },
  {
    year: '2024',
    title: 'Hosted VI JENC',
    titlePt: 'Organização do VI JENC',
    description: 'Hosted VI JENC event for Junior Enterprises, theme "Global Horizons"',
    descriptionPt:
      'Organização do VI JENC para Júnior Empresas, sob o tema "Global Horizons"',
  },
];

export function JourneyTimeline() {
  const { lang } = useLanguage();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [visibleItems, setVisibleItems] = useState<boolean[]>(() =>
    JOURNEY_MILESTONES.map(() => prefersReducedMotion)
  );
  const [openItems, setOpenItems] = useState<boolean[]>(() =>
    JOURNEY_MILESTONES.map(() => false)
  );
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) => prev.map((isOpen, i) => (i === index ? !isOpen : isOpen)));
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setVisibleItems(JOURNEY_MILESTONES.map(() => true));
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    if (mediaQuery.matches || typeof IntersectionObserver === 'undefined') {
      setVisibleItems(JOURNEY_MILESTONES.map(() => true));
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-milestone-index'));
            if (!Number.isNaN(index)) {
              setVisibleItems((prev) => {
                if (prev[index]) return prev;
                const next = [...prev];
                next[index] = true;
                return next;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div className="relative mt-6 sm:mt-12 max-w-3xl mx-auto">
      {/* Thin continuous vertical line centered on the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-[#2DD4BF]/25 via-white/25 to-[#2DD4BF]/25"
      />

      <ol className="relative space-y-5 sm:space-y-9">
        {JOURNEY_MILESTONES.map((milestone, index) => {
          const isVisible = prefersReducedMotion || visibleItems[index];
          const isOpen = openItems[index];
          const isLeft = index % 2 === 0;
          const descId = `journey-milestone-desc-${index}`;

          return (
            <li
              key={`${milestone.year}-${milestone.title}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              data-milestone-index={index}
              className={`relative grid grid-cols-2 items-start overflow-x-clip ${
                prefersReducedMotion
                  ? ''
                  : `transition-all duration-500 ease-out motion-reduce:transition-none ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                    }`
              }`}
            >
              {/* Milestone circle marker aligned on the center vertical line with subtle glow */}
              <span
                aria-hidden="true"
                className={`absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full z-10 transition-all duration-300 motion-reduce:transition-none ${
                  isOpen
                    ? 'bg-white ring-4 ring-[#2DD4BF]/35 shadow-[0_0_16px_4px_rgba(45,212,191,0.75)] scale-110'
                    : 'bg-[#2DD4BF] ring-4 ring-[#2DD4BF]/20 shadow-[0_0_12px_3px_rgba(45,212,191,0.5)]'
                }`}
              />

              {/* Subtle large year watermark in the empty opposite column */}
              <span
                aria-hidden="true"
                style={{ fontFamily: 'var(--font-display)' }}
                className={`pointer-events-none select-none row-start-1 self-center font-extrabold tracking-tight leading-none text-white/[0.08] text-[42px] min-[380px]:text-[50px] sm:text-[76px] ${
                  isLeft
                    ? 'col-start-2 pl-4 sm:pl-10 text-left'
                    : 'col-start-1 pr-4 sm:pr-10 text-right'
                }`}
              >
                {milestone.year}
              </span>

              <div
                className={`row-start-1 relative z-10 ${
                  isLeft
                    ? 'col-start-1 pr-4 sm:pr-8 text-right'
                    : 'col-start-2 pl-4 sm:pl-8 text-left'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={descId}
                  className={`group w-full cursor-pointer rounded-lg px-2 py-1 hover:bg-white/[0.06] transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#053B5A] ${
                    isLeft ? 'text-right' : 'text-left'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 ${
                      isLeft ? 'flex-row-reverse justify-start' : 'justify-start'
                    }`}
                  >
                    <time
                      dateTime={milestone.year}
                      className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#2DD4BF]"
                    >
                      {milestone.year}
                    </time>

                    {/* Subtle clickable '+' hint that rotates cleanly when open */}
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 motion-reduce:transition-none ${
                        isOpen
                          ? 'border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#2DD4BF] rotate-45'
                          : 'border-white/25 bg-white/5 text-white/75 group-hover:border-[#2DD4BF]/70 group-hover:text-[#2DD4BF]'
                      }`}
                    >
                      <svg
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </div>

                  <h3
                    className="mt-1 text-sm sm:text-lg font-bold leading-snug text-white group-hover:text-[#2DD4BF] transition-colors motion-reduce:transition-none break-words"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {lang === 'pt' ? milestone.titlePt : milestone.title}
                  </h3>

                  <div
                    id={descId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-2 text-xs sm:text-[15px] text-slate-200/90 leading-relaxed break-words">
                        {lang === 'pt' ? milestone.descriptionPt : milestone.description}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
