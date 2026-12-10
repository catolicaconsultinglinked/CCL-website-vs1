import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ClientsPage } from './ClientsPage';
import heroServicesImg from '../assets/images/hero_services_consultants_1796066926045.jpg';
import serviceFinancialConsultantsImg from '../assets/images/service_financial_consultants_1796512030091.jpg';
import serviceMarketingConsultantsImg from '../assets/images/service_marketing_consultants_1796512031389.jpg';
import serviceGlobalConsultantsImg from '../assets/images/service_global_consultants_1796512031165.jpg';
import serviceCsrConsultantsImg from '../assets/images/service_csr_consultants_1796512031950.jpg';
import serviceTalentConsultantsImg from '../assets/images/service_talent_consultants_1796512682299.jpg';

type HeroClientLogo = {
  name: string;
  src: string;
  className: string;
};

const HERO_CLIENT_LOGOS: HeroClientLogo[] = [
  {
    name: 'Pestana Hotel Group',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-pestana_d5bff0be.svg`,
    className: 'h-7 sm:h-8 w-auto max-w-[92px]',
  },
  {
    name: 'Gesbanha',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-gesbanha.png`,
    className: 'h-3.5 sm:h-4 w-auto max-w-[108px]',
  },
  {
    name: 'ComparaJá',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-compara-ja_088fe63e.svg`,
    className: 'h-4 sm:h-[18px] w-auto max-w-[105px]',
  },
  {
    name: 'timestamp',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-timestamp_12438a3e.svg`,
    className: 'h-3.5 sm:h-4 w-auto max-w-[96px]',
  },
  {
    name: 'Winestone Group',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-winestone_ac59b81f.svg`,
    className: 'h-7 sm:h-8 w-auto max-w-[94px]',
  },
  {
    name: 'Covengy Renewables',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-covengy.png`,
    className: 'h-6 sm:h-7 w-auto max-w-[108px]',
  },
  {
    name: 'novobanco',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-novobanco_5f5750d5.svg`,
    className: 'h-3.5 sm:h-4 w-auto max-w-[104px]',
  },
  {
    name: 'Emma.',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-emma.png`,
    className: 'h-4 sm:h-5 w-auto max-w-[82px]',
  },
  {
    name: 'granter',
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-granter.png`,
    className: 'h-4 sm:h-5 w-auto max-w-[92px]',
  },
];

type ServiceExample = {
  companyName: string;
  logoSrc: string;
  logoAlt: string;
  logoClassName: string;
  pointsEn: string[];
  pointsPt: string[];
};

type ServicePhoto = {
  src: string;
  altEn: string;
  altPt: string;
  objectPosition?: string;
};

type ServiceItem = {
  id: string;
  number: string;
  titleEn: string;
  titlePt: string;
  descriptionEn?: string;
  descriptionPt?: string;
  icon: ReactNode;
  example?: ServiceExample;
  photo?: ServicePhoto;
};

const SERVICES: ServiceItem[] = [
  {
    id: 'strategic-plan',
    number: '01',
    titleEn: 'Strategic Plan',
    titlePt: 'Plano Estratégico',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
      </svg>
    ),
    example: {
      companyName: 'Pestana Hotel Group',
      logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-pestana_d5bff0be.svg`,
      logoAlt: 'Pestana Hotel Group',
      logoClassName: 'h-16 sm:h-20 w-auto object-contain',
      pointsEn: [
        'Assess Vouchers & Gift Cards',
        'Analyse customer journey',
        'Benchmark best practices',
        'Strengthen products & channels',
      ],
      pointsPt: [
        'Avaliar Vouchers e Cartões Oferta',
        'Analisar a jornada do cliente',
        'Benchmarking de boas práticas',
        'Reforçar produtos e canais',
      ],
    },
  },
  {
    id: 'market-research',
    number: '02',
    titleEn: 'Market Research',
    titlePt: 'Estudos de Mercado',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    example: {
      companyName: 'novobanco',
      logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-novobanco_5f5750d5.svg`,
      logoAlt: 'novobanco',
      logoClassName: 'h-9 sm:h-11 w-auto object-contain',
      pointsEn: [
        'Analyse employee needs',
        'Benchmark competitors',
        'Identify market gaps',
        'Drive service adoption',
      ],
      pointsPt: [
        'Analisar necessidades dos colaboradores',
        'Benchmarking competitivo',
        'Identificar lacunas de mercado',
        'Impulsionar a adoção do serviço',
      ],
    },
  },
  {
    id: 'process-mapping-optimisation',
    number: '03',
    titleEn: 'Process Mapping and Optimisation',
    titlePt: 'Mapeamento e Otimização de Processos',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="6" height="6" rx="1.5" />
        <rect x="15" y="15" width="6" height="6" rx="1.5" />
        <path d="M9 6h4a2 2 0 0 1 2 2v7" />
        <path d="M6 9v7a2 2 0 0 0 2 2h7" />
      </svg>
    ),
    example: {
      companyName: 'Emma.',
      logoSrc: `${import.meta.env.BASE_URL}assets/aistudio/client-emma.png`,
      logoAlt: 'Emma.',
      logoClassName: 'h-11 sm:h-14 w-auto object-contain',
      pointsEn: [
        'Map customer journey',
        'Assess delivery performance',
        'Test returns & refunds',
        'Identify improvements',
      ],
      pointsPt: [
        'Mapear a jornada do cliente',
        'Avaliar o desempenho de entrega',
        'Testar devoluções e reembolsos',
        'Identificar melhorias',
      ],
    },
  },
  {
    id: 'business-financial-plan',
    number: '04',
    titleEn: 'Business & Financial Plan',
    titlePt: 'Plano de Negócio e Financeiro',
    descriptionEn:
      'Financial projections, valuation scenarios, and funding roadmaps that validate growth.',
    descriptionPt:
      'Projeções financeiras, cenários de avaliação e roteiros de capital.',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    photo: {
      src: serviceFinancialConsultantsImg,
      altEn: 'Consultants reviewing financial models and valuation charts together',
      altPt: 'Consultores a analisar modelos financeiros e projeções em equipa',
      objectPosition: 'object-center',
    },
  },
  {
    id: 'internationalisation-plan',
    number: '05',
    titleEn: 'Internationalisation Plan',
    titlePt: 'Plano de Internacionalização',
    descriptionEn:
      'Target-market sizing, entry models, and local partnerships for cross-border expansion.',
    descriptionPt:
      'Dimensionamento de mercados, modelos de entrada e parcerias locais.',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3.6 9h16.8" />
        <path d="M3.6 15h16.8" />
        <path d="M12 3a13.5 13.5 0 0 1 0 18" />
        <path d="M12 3a13.5 13.5 0 0 0 0 18" />
      </svg>
    ),
    photo: {
      src: serviceGlobalConsultantsImg,
      altEn: 'Consultants planning international market expansion overlooking the skyline',
      altPt: 'Consultores a planear expansão internacional em escritório com vista para a cidade',
      objectPosition: 'object-[50%_25%]',
    },
  },
  {
    id: 'marketing-strategy-plan',
    number: '06',
    titleEn: 'Marketing Strategy & Plan',
    titlePt: 'Estratégia e Plano de Marketing',
    descriptionEn:
      'Sharp brand positioning, go-to-market campaigns, and measurable acquisition channels.',
    descriptionPt:
      'Posicionamento de marca, campanhas go-to-market e canais de aquisição.',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2L14.8 8.8L22 9.5L16.5 14.2L18.2 21.2L12 17.5L5.8 21.2L7.5 14.2L2 9.5L9.2 8.8L12 2Z" />
      </svg>
    ),
    photo: {
      src: serviceMarketingConsultantsImg,
      altEn: 'Consultants collaborating on brand positioning and campaign strategy',
      altPt: 'Consultores a desenvolver posicionamento de marca e estratégia de marketing',
      objectPosition: 'object-[50%_42%]',
    },
  },
  {
    id: 'corporate-social-responsibility',
    number: '07',
    titleEn: 'Corporate Social Responsibility Strategy',
    titlePt: 'Estratégia de Responsabilidade Social',
    descriptionEn:
      'Actionable ESG programmes that align measurable impact with long-term value.',
    descriptionPt:
      'Programas ESG que alinham impacto mensurável com valor a longo prazo.',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
    photo: {
      src: serviceCsrConsultantsImg,
      altEn: 'Consultants discussing ESG initiatives inside a green sustainable atrium',
      altPt: 'Consultoras a debater iniciativas ESG num átrio sustentável',
      objectPosition: 'object-[50%_62%]',
    },
  },
  {
    id: 'talent-attraction-retention',
    number: '08',
    titleEn: 'Talent Attraction & Retention',
    titlePt: 'Atração e Retenção de Talento',
    descriptionEn:
      'Employer branding, recruitment journeys, and retention frameworks that attract top talent.',
    descriptionPt:
      'Employer branding, jornadas de recrutamento e modelos de retenção para atrair talento.',
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    photo: {
      src: serviceTalentConsultantsImg,
      altEn: 'Consultants mentoring new talent inside a bright sunlit meeting space',
      altPt: 'Consultores a acompanhar novo talento num espaço de reunião luminoso',
      objectPosition: 'object-[50%_28%]',
    },
  },
];

// Step 0 = Split Hero, Steps 1..8 = Services 01..08
const TOTAL_STEPS = 1 + SERVICES.length;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function getStickyHeaderHeight(): number {
  const header = document.querySelector('#root > div > header');
  if (header) {
    return Math.round(header.getBoundingClientRect().height);
  }
  return 60;
}

export function ServicesPage({
  onNavigateContact,
}: {
  onNavigateContact?: (e: MouseEvent<HTMLAnchorElement>) => void;
} = {}) {
  const { lang } = useLanguage();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(60);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const summaryRef = useRef<HTMLElement | null>(null);
  const lastActiveStepRef = useRef(0);
  const scrollAnimRafRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const applySlideTransforms = () => {
      rafId = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const currentHeaderH = getStickyHeaderHeight();
      setHeaderHeight((prev) => (prev === currentHeaderH ? prev : currentHeaderH));

      const trackRect = track.getBoundingClientRect();
      const stageHeight = stage.offsetHeight || window.innerHeight - currentHeaderH;
      const maxScroll = Math.max(1, track.offsetHeight - stageHeight);
      const scrolledIntoTrack = currentHeaderH - trackRect.top;
      const ratio = clamp(scrolledIntoTrack / maxScroll, 0, 1);
      const step = ratio * (TOTAL_STEPS - 1);
      const nearest = clamp(Math.round(step), 0, TOTAL_STEPS - 1);

      for (let idx = 0; idx < TOTAL_STEPS; idx++) {
        const el = slideRefs.current[idx];
        if (!el) continue;

        const dist = step - idx;
        const absDist = Math.abs(dist);
        const opacity = smoothstep(0.84, 0.14, absDist);
        const translateY = clamp(-dist * 30, -34, 34);

        el.style.opacity = opacity.toFixed(4);
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
        el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
        el.style.pointerEvents = idx === nearest && opacity > 0.35 ? 'auto' : 'none';
      }

      if (nearest !== lastActiveStepRef.current) {
        lastActiveStepRef.current = nearest;
        setActiveStep(nearest);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(applySlideTransforms);
    };

    const cancelAutoScroll = () => {
      if (scrollAnimRafRef.current) {
        window.cancelAnimationFrame(scrollAnimRafRef.current);
        scrollAnimRafRef.current = 0;
      }
    };

    applySlideTransforms();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.addEventListener('wheel', cancelAutoScroll, { passive: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      cancelAutoScroll();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
    };
  }, []);

  const animateWindowScrollTo = (targetY: number, duration = 640) => {
    if (scrollAnimRafRef.current) {
      window.cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = 0;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2) return;

    let startTime: number | null = null;
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = clamp(elapsed / duration, 0, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        scrollAnimRafRef.current = window.requestAnimationFrame(tick);
      } else {
        scrollAnimRafRef.current = 0;
      }
    };

    scrollAnimRafRef.current = window.requestAnimationFrame(tick);
  };

  const scrollToStep = (targetStep: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const currentHeaderH = getStickyHeaderHeight();
    const trackTop =
      track.getBoundingClientRect().top + window.scrollY - currentHeaderH;
    const maxScroll = Math.max(1, track.offsetHeight - stage.offsetHeight);
    const ratio = clamp(targetStep / (TOTAL_STEPS - 1), 0, 1);

    animateWindowScrollTo(trackTop + ratio * maxScroll);
  };

  const handleAdvance = () => {
    if (activeStep < TOTAL_STEPS - 1) {
      scrollToStep(activeStep + 1);
    } else if (summaryRef.current) {
      const currentHeaderH = getStickyHeaderHeight();
      const targetY =
        summaryRef.current.getBoundingClientRect().top +
        window.scrollY -
        currentHeaderH -
        12;
      animateWindowScrollTo(targetY);
    }
  };

  return (
    <main
      id="services"
      className="relative flex-1 bg-[#F2F6F8] text-[#053B5A] overflow-x-clip"
    >
      {/* Unified Smooth Sticky Scrollytelling Track: Step 0 (Split Hero) -> Steps 1..8 (All 8 Services) */}
      <section
        aria-label={lang === 'pt' ? 'Os nossos serviços' : 'Our services'}
        ref={trackRef}
        className="relative h-[560vh] bg-[#053B5A]"
      >
        <div
          ref={stageRef}
          style={{
            top: `${headerHeight}px`,
            height: `calc(100svh - ${headerHeight}px)`,
          }}
          className="sticky w-full overflow-hidden bg-[#053B5A] text-white"
        >
          {/* Ambient soft teal lighting matching About Us palette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[420px] rounded-full bg-[#0D9488]/[0.14] blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 w-[460px] h-[360px] rounded-full bg-[#2DD4BF]/[0.08] blur-[120px]"
          />

          {/* Left-Edge Step Indicator (Services 1 / 8 .. 8 / 8) */}
          <div
            aria-label={
              activeStep > 0 ? `${activeStep} / ${SERVICES.length}` : undefined
            }
            className={`hidden sm:flex flex-col items-center gap-1 absolute left-4 md:left-7 lg:left-10 top-1/2 -translate-y-1/2 z-30 select-none transition-opacity duration-300 ${
              activeStep > 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <span
              className="text-2xl font-extrabold tabular-nums text-white leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {Math.max(1, activeStep)}
            </span>
            <span
              aria-hidden="true"
              className="text-lg font-bold text-[#2DD4BF] leading-none my-0.5"
            >
              /
            </span>
            <span
              className="text-2xl font-extrabold tabular-nums text-white/85 leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {SERVICES.length}
            </span>

            <div className="mt-4 flex flex-col gap-2">
              {SERVICES.map((s, idx) => {
                const stepNum = idx + 1;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToStep(stepNum)}
                    aria-label={`${stepNum}. ${lang === 'pt' ? s.titlePt : s.titleEn}`}
                    className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      stepNum === activeStep
                        ? 'h-5 bg-[#2DD4BF]'
                        : 'h-1.5 bg-white/30 hover:bg-white/65'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Mobile compact counter top-left when inside services 1..8 */}
          {activeStep > 0 && (
            <div className="sm:hidden absolute top-3.5 left-5 z-30 flex items-center gap-1.5 text-sm font-extrabold tabular-nums">
              <span className="text-white">{activeStep}</span>
              <span className="text-[#2DD4BF]">/</span>
              <span className="text-white/75">{SERVICES.length}</span>
            </div>
          )}

          {/* STEP 0: Porsche-Style Split Hero (NOTE: no inline style prop in JSX so rAF styles are never overwritten) */}
          <div
            ref={(el) => {
              slideRefs.current[0] = el;
            }}
            className="absolute inset-0 grid grid-cols-1 grid-rows-[auto_1fr] lg:grid-rows-1 lg:grid-cols-2 will-change-[opacity,transform]"
          >
            {/* Left Half: Solid Deep Navy + Diagonal Bars + Headline + Clear 9 Client Logos Grid */}
            <div className="relative flex flex-col justify-start pt-4 pb-2 sm:pt-6 sm:pb-4 lg:justify-center lg:py-8 px-6 sm:px-12 lg:px-16">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-5 sm:top-10 w-7 sm:w-12 h-28 sm:h-48 text-[#2DD4BF]"
                viewBox="0 0 64 220"
                fill="currentColor"
              >
                <polygon points="0,36 64,0 64,22 0,58" />
                <polygon points="0,98 46,72 46,94 0,120" opacity="0.85" />
              </svg>

              <div className="relative z-10 max-w-lg pl-3 sm:pl-4">
                <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
                  {lang === 'pt' ? 'Os Nossos Serviços' : 'Our Services'}
                </p>

                <h1
                  className="mt-1.5 sm:mt-2 text-2xl sm:text-4xl lg:text-[46px] font-extrabold uppercase tracking-tight leading-[1.04] text-white text-balance"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {lang === 'pt' ? (
                    <>
                      Estratégia.
                      <br />
                      Execução.
                      <br />
                      Impacto.
                    </>
                  ) : (
                    <>
                      Strategy.
                      <br />
                      Execution.
                      <br />
                      Impact.
                    </>
                  )}
                </h1>

                <p className="mt-2 sm:mt-4 text-sm sm:text-lg font-semibold text-slate-200 tracking-wide">
                  {lang === 'pt'
                    ? '25+ projetos entregues desde 2020'
                    : '25+ projects delivered since 2020'}
                </p>

                {/* Crisp, Unclipped 9 Client Logos Grid on Clean Solid Navy Surface */}
                <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-white/15">
                  <div className="grid grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-3.5 items-center justify-items-center">
                    {HERO_CLIENT_LOGOS.map((client) => (
                      <div
                        key={client.name}
                        className="flex items-center justify-center w-full h-7 sm:h-9"
                      >
                        <img
                          src={client.src}
                          alt={client.name}
                          className={`${client.className} object-contain brightness-0 invert`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToStep(1)}
                  className="mt-2.5 sm:mt-5 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#2DD4BF] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] rounded py-1"
                >
                  <span>{lang === 'pt' ? 'Explorar' : 'Explore'}</span>
                  <svg
                    className="w-4 h-4 je-scroll-hint-arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <polyline points="19 12 12 19 5 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right Half (Desktop) / Lower Fill (Mobile): Clean Full-Bleed Consulting Team Photography */}
            <div className="relative block min-h-[120px] bg-[#032940] overflow-hidden">
              {!heroImgFailed && (
                <img
                  src={heroServicesImg}
                  alt={
                    lang === 'pt'
                      ? 'Equipa de consultores da Católica Consulting Linked'
                      : 'Católica Consulting Linked consultants team'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-[50%_22%]"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lg:hidden"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(5, 59, 90, 0.92) 0%, rgba(5, 59, 90, 0.28) 28%, rgba(5, 59, 90, 0) 62%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden lg:block"
                style={{
                  background:
                    'linear-gradient(to right, rgba(5, 59, 90, 0.35) 0%, rgba(5, 59, 90, 0.06) 28%, rgba(5, 59, 90, 0) 100%)',
                }}
              />
            </div>
          </div>

          {/* STEPS 1..8: Smooth-Crossfading Uniform Service Slides (no inline opacity/transform in JSX) */}
          <div className="relative w-full h-full max-w-6xl mx-auto px-5 sm:px-14 lg:px-20 pointer-events-none">
            {SERVICES.map((service, idx) => {
              const stepIdx = idx + 1;
              const isCurrent = stepIdx === activeStep;

              const title = lang === 'pt' ? service.titlePt : service.titleEn;
              const description =
                lang === 'pt' ? service.descriptionPt : service.descriptionEn;

              return (
                <article
                  key={service.id}
                  ref={(el) => {
                    slideRefs.current[stepIdx] = el;
                  }}
                  aria-hidden={!isCurrent}
                  className="absolute inset-x-5 sm:inset-x-14 lg:inset-x-20 top-9 bottom-3 flex items-center md:top-0 md:bottom-0 will-change-[opacity,transform]"
                >
                  <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-7 md:gap-12 items-center">
                  {/* Left: Concise Minimalist Text */}
                  <div className="md:col-span-5 text-left">
                    <h2
                      className="text-xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-white leading-[1.12] text-balance"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {title}
                    </h2>

                    {service.example ? (
                      <>
                        {/* Highlighted Client Project Callout */}
                        <p className="mt-2 sm:mt-4 inline-flex items-center gap-2 text-[11.5px] sm:text-[13px] font-bold uppercase tracking-[0.15em] text-[#2DD4BF]">
                          <span
                            aria-hidden="true"
                            className="w-4 sm:w-5 h-[2px] bg-[#2DD4BF] shrink-0"
                          />
                          <span>
                            {lang === 'pt'
                              ? `Projeto realizado para ${service.example.companyName}`
                              : `Project delivered for ${service.example.companyName}`}
                          </span>
                        </p>

                        <ul className="mt-2.5 sm:mt-4 space-y-1 sm:space-y-2">
                          {(lang === 'pt'
                            ? service.example.pointsPt
                            : service.example.pointsEn
                          ).map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2.5 sm:gap-3 text-[13px] sm:text-[15.5px] text-slate-100 leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : description ? (
                      <p className="mt-2.5 sm:mt-4 text-[14px] sm:text-lg text-slate-200 leading-relaxed">
                        {description}
                      </p>
                    ) : null}
                  </div>

                  {/* Right: Uniform Size, Shape & Design Across All 8 Services */}
                  <div className="md:col-span-7 flex justify-center md:justify-end">
                    <div className="relative w-full max-w-[460px] lg:max-w-[500px] px-2.5 pb-3.5 pt-1 sm:px-7 sm:pb-7 sm:pt-2">
                      {/* Uniform Diagonal Hatched Pattern */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 top-5 sm:top-8"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(45, 212, 191, 0.34) 10px, rgba(45, 212, 191, 0.34) 11.5px)',
                        }}
                      />

                      {/* Uniform Visual Card Container */}
                      <div className="relative z-10 w-full aspect-[4/3] max-h-[45vh] sm:max-h-[54vh] overflow-hidden rounded-xl shadow-[0_24px_56px_-14px_rgba(2,22,36,0.7)] ring-1 ring-white/15 bg-white">
                        {service.example ? (
                          <div className="w-full h-full px-6 py-4 sm:px-10 sm:py-7 flex flex-col items-center justify-center text-center bg-white">
                            <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#0D9488] mb-3 sm:mb-5">
                              {lang === 'pt' ? 'Caso de Cliente CCL' : 'CCL Client Case'}
                            </p>
                            <img
                              src={service.example.logoSrc}
                              alt={service.example.logoAlt}
                              className={service.example.logoClassName}
                            />
                          </div>
                        ) : service.photo ? (
                          <img
                            src={service.photo.src}
                            alt={
                              lang === 'pt'
                                ? service.photo.altPt
                                : service.photo.altEn
                            }
                            className={`w-full h-full object-cover ${
                              service.photo.objectPosition ?? 'object-center'
                            }`}
                          />
                        ) : null}
                      </div>

                      {/* Uniform Animated Downward Double-Chevron */}
                      <button
                        type="button"
                        onClick={handleAdvance}
                        aria-label={
                          activeStep < TOTAL_STEPS - 1
                            ? lang === 'pt'
                              ? 'Próximo serviço'
                              : 'Next service'
                            : lang === 'pt'
                            ? 'Ver resumo dos serviços'
                            : 'View services summary'
                        }
                        className="group absolute -bottom-1 right-1 sm:right-2 z-20 p-2 text-[#2DD4BF] hover:text-white transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] rounded"
                      >
                        <svg
                          className="w-9 h-9 sm:w-14 sm:h-14 je-scroll-hint-arrow drop-shadow-[0_6px_14px_rgba(5,59,90,0.45)]"
                          viewBox="0 0 64 64"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 12L32 24L52 12V22L32 34L12 22V12Z" />
                          <path d="M12 31L32 43L52 31V41L32 53L12 41V31Z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Static Non-Clickable 8-Box Summary Grid Matching Service Portfolio Slide */}
      <section
        ref={summaryRef}
        aria-label={lang === 'pt' ? 'Portfólio de Serviços' : 'Service Portfolio'}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#0D9488]/[0.07] blur-[90px]"
        />

        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
          {SERVICES.map((service) => {
            const title = lang === 'pt' ? service.titlePt : service.titleEn;

            return (
              <div
                key={service.id}
                className="relative rounded-xl px-3.5 py-4 sm:px-5 sm:py-5 bg-white text-[#053B5A] shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] flex flex-col justify-between min-h-[104px] sm:min-h-[116px]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#0D9488]">{service.icon}</span>
                  <span className="text-[10.5px] font-semibold tracking-[0.14em] tabular-nums text-slate-400">
                    {service.number}
                  </span>
                </div>

                <h3
                  className="mt-2.5 text-[12.5px] sm:text-[14.5px] font-bold leading-snug text-[#053B5A] text-balance"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {title}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

      {/* Seamless Scroll Continuation Directly into Clients Section */}
      <ClientsPage lang={lang} onNavigateContact={onNavigateContact} embedded />
    </main>
  );
}
