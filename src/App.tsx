/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState, type MouseEvent } from 'react';
import { useLanguage } from './context/LanguageContext';
import { CclBrandLockup } from './components/ClientLogos';
import { NextPageBanner, type NextPageOverride } from './components/NextPageBanner';
import { MobileFullScreenMenu } from './components/MobileFullScreenMenu';
import {
  PastEventsSection,
  getEventBySlug,
  getEventSlug,
} from './components/PastEventsSection';
import { HomeHeroCarousel } from './components/HomeHeroCarousel';
import type { MemberProfileData } from './components/MemberProfilePage';
import { CookieConsentUI } from './components/CookieConsentUI';

const ClientsPage = lazy(() =>
  import('./components/ClientsPage').then((m) => ({ default: m.ClientsPage }))
);
const ServicesPage = lazy(() =>
  import('./components/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const JourneyTimeline = lazy(() =>
  import('./components/JourneyTimeline').then((m) => ({
    default: m.JourneyTimeline,
  }))
);
const JuniorEnterprisesSection = lazy(() =>
  import('./components/JuniorEnterprisesSection').then((m) => ({
    default: m.JuniorEnterprisesSection,
  }))
);
const AdvisoryBoardSection = lazy(() =>
  import('./components/AdvisoryBoardSection').then((m) => ({
    default: m.AdvisoryBoardSection,
  }))
);
const EventDetailPage = lazy(() =>
  import('./components/EventDetailPage').then((m) => ({
    default: m.EventDetailPage,
  }))
);
const StrategicPlanPage = lazy(() =>
  import('./components/StrategicPlanPage').then((m) => ({
    default: m.StrategicPlanPage,
  }))
);
const MarketResearchPage = lazy(() =>
  import('./components/MarketResearchPage').then((m) => ({
    default: m.MarketResearchPage,
  }))
);
const ProcessOptimisationPage = lazy(() =>
  import('./components/ProcessOptimisationPage').then((m) => ({
    default: m.ProcessOptimisationPage,
  }))
);
const BusinessFinancialPlanPage = lazy(() =>
  import('./components/BusinessFinancialPlanPage').then((m) => ({
    default: m.BusinessFinancialPlanPage,
  }))
);
const MemberProfilePage = lazy(() =>
  import('./components/MemberProfilePage').then((m) => ({
    default: m.MemberProfilePage,
  }))
);
const CookiePolicyPage = lazy(() =>
  import('./components/CookiePolicyPage').then((m) => ({
    default: m.CookiePolicyPage,
  }))
);
import {
  disableAnalytics,
  enableAnalytics,
  readStoredCookieConsent,
  saveCookieConsent,
  trackEvent,
  trackPageView,
  type CookieConsent,
} from './utils/analytics';

type NavId = 'home' | 'about' | 'services' | 'clients' | 'team' | 'contact';

type NavItem = {
  id: NavId;
  labelEn: string;
  labelPt: string;
  href: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'about', labelEn: 'About Us', labelPt: 'Sobre Nós', href: '#about' },
  { id: 'services', labelEn: 'Services', labelPt: 'Serviços', href: '#services' },
  { id: 'clients', labelEn: 'Clients', labelPt: 'Clientes', href: '#clients' },
  { id: 'team', labelEn: 'Team', labelPt: 'Equipa', href: '#team' },
  { id: 'contact', labelEn: 'Contact Us', labelPt: 'Contacte-nos', href: '#contact' },
];

type DepartmentLeader = MemberProfileData & {
  department: string;
  departmentPt: string;
};

const PRESIDENT: MemberProfileData = {
  slug: 'president',
  name: 'João Fialho Henriques',
  title: 'President',
  titlePt: 'Presidente',
  location: 'Católica Consulting Linked',
  email: 'geral@catolicaconsultinglinked.pt',
  photo: `${import.meta.env.BASE_URL}assets/aistudio/image_f15cefad.png`,
  photoClassName: 'object-[50%_18%] scale-[1.28] origin-[50%_18%]',
  linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-fialho-henriques/',
  bio: [
    'João Fialho Henriques is the President of the Board of Católica Consulting Linked. Organised, demanding and creative, he first took on leadership roles in student clubs during his undergraduate studies at Católica-Lisbon SBE, including a semester in Rio de Janeiro.',
    "He is now pursuing a Master's in Management, specialising in Strategy and Consulting, through a double degree with WU Vienna.",
    'Originally from Benedita, he spends his free time with friends and family, at the gym, catching up on series or using AI to build things nobody asked for — yet.',
  ].join('\n\n'),
};

const VICE_PRESIDENTS: MemberProfileData[] = [
  {
    slug: 'carolina-requicha',
    name: 'Carolina Requicha',
    title: 'Internal Vice-President',
    titlePt: 'Vice-Presidente Interna',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_8b0d4e3d.png`,
    photoClassName: 'object-[49%_21%] scale-[1.35] origin-[49%_21%]',
    linkedinUrl: 'https://www.linkedin.com/in/carolina-requicha-85b658386/',
    bio: [
      'Carolina Requicha is a Management and Business Administration undergraduate at Católica Lisbon School of Business & Economics. She serves as Internal Vice-President of Católica Consulting Linked (CCL), where she coordinates the audit process, oversees consulting projects and supervises the Finance & Commercial and Operations & Quality departments.',
      'She joined CCL as a consultant, contributing to financial analyses and commercial proposals for client projects. She is particularly interested in the healthcare and energy sectors and in how management decisions shape the way organisations operate, invest and grow.',
    ].join('\n\n'),
  },
  {
    slug: 'ines-proenca',
    name: 'Inês Proença',
    title: 'External Vice-President',
    titlePt: 'Vice-Presidente Externa',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_5fde03d2.png`,
    photoClassName: 'object-[48%_20%] scale-[1.35] origin-[48%_20%]',
    linkedinUrl: 'https://www.linkedin.com/in/in%C3%AAs-proen%C3%A7a-4232802a0/',
    bio: [
      "Inês Proença is a Business Administration student at Católica Lisbon School of Business & Economics. She is the External Vice-President of Católica Consulting Linked (CCL), where she leads international relations, develops strategic partnerships and drives the organisation's internationalisation initiatives.",
      'She is also President of the Católica Marketing Club, having previously served as Director of Partnerships, where she gained experience in partnership development, team leadership and project management. Previously, she interned at PwC in Strategy& and at Meliá Hotels International in Madrid, gaining experience in strategy, business development, sales and marketing across different business areas.',
      'Her interests lie in strategy consulting, marketing, entrepreneurship and international business, with a particular passion for problem-solving, creative thinking and strategic development.',
    ].join('\n\n'),
  },
];

const DEPARTMENT_LEADERS: DepartmentLeader[] = [
  {
    slug: 'monica-melo',
    name: 'Mónica Melo',
    title: 'Director of Marketing & Communication',
    titlePt: 'Diretora de Marketing e Comunicação',
    department: 'Marketing & Communication',
    departmentPt: 'Marketing e Comunicação',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_d5891adc.png`,
    photoClassName: 'object-[49%_22%] scale-[1.32] origin-[49%_22%]',
    linkedinUrl: 'https://www.linkedin.com/in/m%C3%B3nica-pardal-melo-332886386/',
    bio: [
      "Mónica Pardal Melo is Director of Marketing & Communication at CCL, where she leads the organisation's brand strategy, digital presence and market research. She previously served as a Consultant, gaining experience in strategy and client relations.",
      'Her standard of excellence was forged through years of pursuing a piano career, earning 10+ first prizes, including Honours at the XX St. Cecilia International Competition. Today, she brings that same discipline and creativity to business.',
      "Driven by initiative, Mónica has previously served as a Model United Nations Secretary-General, directed marketing and design for her Student Association, co-developed a NGO charity project and volunteered with the elderly. Currently, she is pursuing a Bachelor's degree in Business Administration, with interests in marketing, strategy and brand development.",
    ].join('\n\n'),
  },
  {
    slug: 'afonso-fernandes',
    name: 'Afonso Fernandes',
    title: 'Director of Operations & Quality',
    titlePt: 'Diretor de Operações e Qualidade',
    department: 'Operations & Quality',
    departmentPt: 'Operações e Qualidade',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_081cff2f.png`,
    photoClassName: 'object-[50%_18%] scale-[1.32] origin-[50%_18%]',
    linkedinUrl: 'https://www.linkedin.com/in/afonso-fernandes-11480a399/',
    bio: [
      'Afonso Fernandes is a second-year Management undergraduate at Católica Lisbon School of Business & Economics (CLSBE) and a former football team captain at Negrais. During his summer internship at Artificial Owl, an EdTech startup, he built the company’s website and worked in sales, reaching out to schools and speaking directly with prospective clients.',
      'He joined Católica Consulting Linked (CCL) in February 2026 and now serves as Head of Operations & Quality.',
    ].join('\n\n'),
  },
  {
    slug: 'tiago-guerra',
    name: 'Tiago Guerra',
    title: 'Director of Finance & Commercial',
    titlePt: 'Diretor de Finanças e Comercial',
    department: 'Finance & Commercial',
    departmentPt: 'Finanças e Comercial',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_bcfb569c.png`,
    photoClassName: 'object-[49%_19%] scale-[1.32] origin-[49%_19%]',
    linkedinUrl: 'https://www.linkedin.com/in/tiago-guerra-63a4b6327/',
    bio: [
      "Tiago Guerra is an Econometrics’ Teaching Assistant at Católica Lisbon School of Business & Economics (CLSBE), where he earned his Bachelor's degree in Economics and is currently pursuing a Master's in Finance, with a specialisation in Corporate Finance, both under the school's Merit Scholarship Program.",
      "Alongside his studies, he is F&C Director at CCL, previously led CLIP's IB department, and worked in international sales strategy at Grupo Nabeiro - Delta Cafés.",
      'His interests lie in corporate finance, equity valuation and applied data analysis, with a professional target on Strategy Consulting, Private Equity and M&A. He is proficient in R and has a working knowledge of Python, VBA and C.',
    ].join('\n\n'),
  },
  {
    slug: 'isabel-garcia',
    name: 'Isabel Garcia',
    title: 'Director of Human Resources',
    titlePt: 'Diretora de Recursos Humanos',
    department: 'Human Resources',
    departmentPt: 'Recursos Humanos',
    location: 'Católica Consulting Linked',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/image_5314ab66.png`,
    photoClassName: 'object-[50%_20%] scale-[1.32] origin-[50%_20%]',
    linkedinUrl: 'https://www.linkedin.com/in/isabel-cordovil-garcia-1408033a6/',
    bio: [
      "Isabel Garcia is a Business Administration student at Católica Lisbon School of Business & Economics (CLSBE), where she is currently pursuing her Bachelor's degree. She leads the Human Resources Department at Católica Consulting Linked (CCL), the school's Junior Enterprise, overseeing recruitment, talent development and internal performance management.",
      'She previously participated in the Euronext Blue Challenge, serving as CEO of "Goldies", awarded 2nd National Prize in 2024, and CMO of NextWave, which received an Honorable Mention in 2025. Her professional experience also includes working at Furnas Lake Forest Living, a four star rated hotel in the Azores, and volunteering at Banco Alimentar. These experiences brought her valuable interpersonal, problem-solving and time-management skills.',
      'Her interests lie in management, human resources, entrepreneurship and business strategy, with a particular focus on people development and organizational growth.',
    ].join('\n\n'),
  },
];

// Ordered list of all team members with dedicated profile pages (matches Team page order).
const ORDERED_MEMBER_PROFILES: MemberProfileData[] = [
  PRESIDENT,
  ...VICE_PRESIDENTS,
  ...DEPARTMENT_LEADERS,
];

// Registry of team members with dedicated profile pages enabled.
// Add additional members here one by one as their profile bios are ready.
const MEMBER_PROFILES_BY_SLUG: Record<string, MemberProfileData> =
  Object.fromEntries(ORDERED_MEMBER_PROFILES.map((member) => [member.slug, member]));

const PARTNER_LOGOS = [
  { src: `${import.meta.env.BASE_URL}assets/aistudio/client-bcg_6186060d.svg`, alt: 'BCG' },
  { src: `${import.meta.env.BASE_URL}assets/aistudio/client-bnp_bd3b4b03.svg`, alt: 'BNP Paribas' },
  { src: `${import.meta.env.BASE_URL}assets/aistudio/client-ey_3a56b88e.svg`, alt: 'EY' },
  { src: `${import.meta.env.BASE_URL}assets/aistudio/client-deloitte_a4aece78.svg`, alt: 'Deloitte' },
  {
    src: `${import.meta.env.BASE_URL}assets/aistudio/client-unicorn-factory-lisboa_89ee3a06.svg`,
    alt: 'Unicorn Factory Lisboa',
  },
];

const PARTNER_MARQUEE_REPEATS = [0, 1, 2];

function getMemberSlugFromHash(hash: string): string | null {
  const match =
    hash.match(/^#\/?member=([a-z0-9-]+)$/i) ||
    hash.match(/(?:^#|&)member=([a-z0-9-]+)/i);
  const candidate = match ? match[1].trim().toLowerCase() : '';
  return candidate && MEMBER_PROFILES_BY_SLUG[candidate] ? candidate : null;
}

function isCookiePolicyLocation(pathname: string, hash: string): boolean {
  const fromHash = hash.replace(/^#\/?/, '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return fromHash === 'cookie-policy' || fromPath === 'cookie-policy';
}

function isStrategicPlanLocation(pathname: string, hash: string): boolean {
  const fromHash = hash.replace(/^#\/?/, '').replace(/\/+$/g, '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return (
    fromPath === 'services/strategic-plan' ||
    fromHash === 'services/strategic-plan'
  );
}

function isMarketResearchLocation(pathname: string, hash: string): boolean {
  const fromHash = hash.replace(/^#\/?/, '').replace(/\/+$/g, '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return (
    fromPath === 'services/market-research' ||
    fromHash === 'services/market-research'
  );
}

function isProcessOptimisationLocation(pathname: string, hash: string): boolean {
  const fromHash = hash.replace(/^#\/?/, '').replace(/\/+$/g, '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return (
    fromPath === 'services/process-optimisation' ||
    fromHash === 'services/process-optimisation'
  );
}

function isBusinessFinancialPlanLocation(pathname: string, hash: string): boolean {
  const fromHash = hash.replace(/^#\/?/, '').replace(/\/+$/g, '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  return (
    fromPath === 'services/business-financial-plan' ||
    fromHash === 'services/business-financial-plan'
  );
}

function getEventSlugFromLocation(pathname: string, hash: string): string | null {
  const hashMatch = hash.match(/^#\/?events\/([a-z0-9-]+)\/?$/i);
  const pathMatch = pathname.match(/^\/?events\/([a-z0-9-]+)\/?$/i);
  const candidate = (hashMatch?.[1] || pathMatch?.[1] || '').trim().toLowerCase();
  return candidate && getEventBySlug(candidate) ? candidate : null;
}

function getSectionFromLocation(pathname: string, hash: string): NavId {
  if (getMemberSlugFromHash(hash)) {
    return 'team';
  }
  if (
    isStrategicPlanLocation(pathname, hash) ||
    isMarketResearchLocation(pathname, hash) ||
    isProcessOptimisationLocation(pathname, hash) ||
    isBusinessFinancialPlanLocation(pathname, hash)
  ) {
    return 'services';
  }
  if (getEventSlugFromLocation(pathname, hash)) {
    return 'home';
  }
  const fromHash = hash.replace('#', '').toLowerCase();
  const fromPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const candidate = fromHash || fromPath;
  if (
    candidate === 'home' ||
    candidate === 'about' ||
    candidate === 'services' ||
    candidate === 'clients' ||
    candidate === 'team' ||
    candidate === 'contact'
  ) {
    return candidate;
  }
  return 'home';
}

export default function App() {
  const { lang, setLang } = useLanguage();
  const [selectedMember, setSelectedMember] = useState<string | null>(() =>
    getMemberSlugFromHash(window.location.hash)
  );
  const [selectedEventSlug, setSelectedEventSlug] = useState<string | null>(() =>
    getEventSlugFromLocation(window.location.pathname, window.location.hash)
  );
  const [showCookiePolicy, setShowCookiePolicy] = useState<boolean>(() =>
    isCookiePolicyLocation(window.location.pathname, window.location.hash)
  );
  const [showStrategicPlan, setShowStrategicPlan] = useState<boolean>(() =>
    isStrategicPlanLocation(window.location.pathname, window.location.hash)
  );
  const [showMarketResearch, setShowMarketResearch] = useState<boolean>(() =>
    isMarketResearchLocation(window.location.pathname, window.location.hash)
  );
  const [showProcessOptimisation, setShowProcessOptimisation] = useState<boolean>(
    () =>
      isProcessOptimisationLocation(
        window.location.pathname,
        window.location.hash
      )
  );
  const [showBusinessFinancialPlan, setShowBusinessFinancialPlan] =
    useState<boolean>(() =>
      isBusinessFinancialPlanLocation(
        window.location.pathname,
        window.location.hash
      )
    );
  const [activeNav, setActiveNav] = useState<NavId>(() =>
    getSectionFromLocation(window.location.pathname, window.location.hash)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(() =>
    readStoredCookieConsent()
  );
  const [cookiePreferencesOpen, setCookiePreferencesOpen] = useState(false);

  const analyticsConsented = Boolean(cookieConsent?.analytics);

  useEffect(() => {
    const syncRoute = () => {
      setSelectedMember(getMemberSlugFromHash(window.location.hash));
      setSelectedEventSlug(
        getEventSlugFromLocation(window.location.pathname, window.location.hash)
      );
      setShowCookiePolicy(
        isCookiePolicyLocation(window.location.pathname, window.location.hash)
      );
      setShowStrategicPlan(
        isStrategicPlanLocation(window.location.pathname, window.location.hash)
      );
      setShowMarketResearch(
        isMarketResearchLocation(window.location.pathname, window.location.hash)
      );
      setShowProcessOptimisation(
        isProcessOptimisationLocation(
          window.location.pathname,
          window.location.hash
        )
      );
      setShowBusinessFinancialPlan(
        isBusinessFinancialPlanLocation(
          window.location.pathname,
          window.location.hash
        )
      );
      setActiveNav(
        getSectionFromLocation(window.location.pathname, window.location.hash)
      );
      setMobileMenuOpen(false);
      if (window.location.hash === '#past-events') {
        window.requestAnimationFrame(() => {
          document
            .getElementById('past-events')
            ?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    if (analyticsConsented) {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
  }, [analyticsConsented]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const getRootBase = () => {
    const pathname =
      isStrategicPlanLocation(window.location.pathname, window.location.hash) ||
      isMarketResearchLocation(window.location.pathname, window.location.hash) ||
      isProcessOptimisationLocation(
        window.location.pathname,
        window.location.hash
      ) ||
      isBusinessFinancialPlanLocation(
        window.location.pathname,
        window.location.hash
      )
        ? '/'
        : window.location.pathname || '/';
    return `${pathname}${window.location.search}`;
  };

  const handleNavigate = (itemId: NavId, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    if (itemId === 'contact') {
      trackEvent('contact_click');
    }
    const base = getRootBase();
    const targetUrl = itemId === 'home' ? base || '/' : `${base}#${itemId}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setActiveNav(itemId);
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenStrategicPlan = (e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    const targetUrl = `/services/strategic-plan${window.location.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setShowStrategicPlan(true);
    setActiveNav('services');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenMarketResearch = (e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    const targetUrl = `/services/market-research${window.location.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setShowMarketResearch(true);
    setActiveNav('services');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenProcessOptimisation = (
    e?: MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) {
      e.preventDefault();
    }
    const targetUrl = `/services/process-optimisation${window.location.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowBusinessFinancialPlan(false);
    setShowProcessOptimisation(true);
    setActiveNav('services');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenBusinessFinancialPlan = (
    e?: MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) {
      e.preventDefault();
    }
    const targetUrl = `/services/business-financial-plan${window.location.search}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(true);
    setActiveNav('services');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenMemberProfile = (
    slug: string,
    e?: MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) {
      e.preventDefault();
    }
    const base = getRootBase();
    const targetUrl = `${base}#member=${slug}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(slug);
    setSelectedEventSlug(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setActiveNav('team');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleOpenEvent = (slug: string, e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    const base = getRootBase();
    const targetUrl = `${base}#/events/${slug}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setSelectedEventSlug(slug);
    setActiveNav('home');
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleBackToHomeEvents = (e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    const base = getRootBase();
    const targetUrl = `${base}#past-events`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setShowCookiePolicy(false);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setSelectedEventSlug(null);
    setActiveNav('home');
    setMobileMenuOpen(false);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const section = document.getElementById('past-events');
        if (section) {
          section.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
    });
  };

  const handleGoCookiePolicy = (e?: MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    const base = getRootBase();
    const targetUrl = `${base}#cookie-policy`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setSelectedMember(null);
    setSelectedEventSlug(null);
    setShowStrategicPlan(false);
    setShowMarketResearch(false);
    setShowProcessOptimisation(false);
    setShowBusinessFinancialPlan(false);
    setShowCookiePolicy(true);
    setMobileMenuOpen(false);
    scrollToTop();
  };

  const handleAcceptAllCookies = () => {
    setCookieConsent(saveCookieConsent(true));
    setCookiePreferencesOpen(false);
  };

  const handleRejectNonEssentialCookies = () => {
    setCookieConsent(saveCookieConsent(false));
    setCookiePreferencesOpen(false);
  };

  const handleSaveCookiePreferences = (analytics: boolean) => {
    setCookieConsent(saveCookieConsent(analytics));
    setCookiePreferencesOpen(false);
  };

  const handleOpenCookieSettings = () => {
    setCookiePreferencesOpen(true);
  };

  const handleBackToTeam = (e?: MouseEvent<HTMLAnchorElement>) => {
    handleNavigate('team', e);
  };

  const handleGoHome = (e: MouseEvent<HTMLAnchorElement>) => {
    handleNavigate('home', e);
  };

  const handleGoContact = (e: MouseEvent<HTMLAnchorElement>) => {
    handleNavigate('contact', e);
  };

  const activeMemberProfile = selectedMember
    ? MEMBER_PROFILES_BY_SLUG[selectedMember] ?? null
    : null;
  const activeEvent = getEventBySlug(selectedEventSlug);
  const isCookiePolicyPage = showCookiePolicy;
  const isStrategicPlanPage =
    !isCookiePolicyPage &&
    !activeEvent &&
    !activeMemberProfile &&
    showStrategicPlan;
  const isMarketResearchPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    showMarketResearch;
  const isProcessOptimisationPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !activeEvent &&
    !activeMemberProfile &&
    showProcessOptimisation;
  const isBusinessFinancialPlanPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !activeEvent &&
    !activeMemberProfile &&
    showBusinessFinancialPlan;
  const isHomePage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'home';
  const isClientsPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'clients';
  const isServicesPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'services';
  const isTeamPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'team';
  const isAboutPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'about';
  const isContactPage =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    !activeMemberProfile &&
    activeNav === 'contact';
  const showFloatingContact =
    !isCookiePolicyPage &&
    !isStrategicPlanPage &&
    !isMarketResearchPage &&
    !isProcessOptimisationPage &&
    !isBusinessFinancialPlanPage &&
    !activeEvent &&
    activeNav !== 'home' &&
    activeNav !== 'contact';

  const currentPagePath = isCookiePolicyPage
    ? '/cookie-policy'
    : isStrategicPlanPage
      ? '/services/strategic-plan'
      : isMarketResearchPage
        ? '/services/market-research'
        : isProcessOptimisationPage
          ? '/services/process-optimisation'
          : isBusinessFinancialPlanPage
            ? '/services/business-financial-plan'
            : activeEvent
              ? `/events/${getEventSlug(activeEvent.title)}`
              : activeMemberProfile
                ? `/team/${activeMemberProfile.slug}`
                : activeNav === 'home'
                  ? '/'
                  : `/${activeNav}`;

  const currentPageTitle = isCookiePolicyPage
    ? 'Cookie Policy | Católica Consulting Linked'
    : isStrategicPlanPage
      ? 'Strategic Plan | Católica Consulting Linked'
      : isMarketResearchPage
        ? 'Market Research | Católica Consulting Linked'
        : isProcessOptimisationPage
          ? 'Process Mapping & Optimisation | Católica Consulting Linked'
          : isBusinessFinancialPlanPage
            ? 'Business & Financial Plan | Católica Consulting Linked'
            : activeEvent
              ? `${activeEvent.title} | Católica Consulting Linked`
              : activeMemberProfile
              ? `${activeMemberProfile.name} | Católica Consulting Linked`
              : activeNav === 'home'
                ? 'Católica Consulting Linked'
                : `${
                    NAV_ITEMS.find((item) => item.id === activeNav)?.labelEn ?? activeNav
                  } | Católica Consulting Linked`;

  useEffect(() => {
    if (!analyticsConsented) return;
    trackPageView(currentPagePath, currentPageTitle);
  }, [analyticsConsented, currentPagePath, currentPageTitle]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#053B5A] font-sans">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      {/* Header matching CCL reference */}
      <header
        data-menu-open={mobileMenuOpen ? 'true' : 'false'}
        className={`mobile-menu-header sticky top-0 z-[60] md:z-40 border-b px-5 sm:px-8 py-3 ${
          mobileMenuOpen
            ? 'bg-transparent border-transparent md:bg-white md:border-slate-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={handleGoHome}
            aria-label="Católica Consulting Linked Home"
            className="shrink-0"
          >
            <CclBrandLockup variant="dark" onDarkOverlay={mobileMenuOpen} />
          </a>

          {/* Desktop Navigation + Socials + EN/PT */}
          <div className="hidden md:flex items-center gap-7">
            <nav aria-label="Main Navigation">
              <ul className="flex items-center gap-6 text-[13px] font-medium text-[#053B5A]/80">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    !isCookiePolicyPage && !activeEvent && activeNav === item.id;
                  const isContact = item.id === 'contact';
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavigate(item.id, e)}
                        aria-current={isActive ? 'page' : undefined}
                        className={
                          isContact
                            ? 'whitespace-nowrap shrink-0 inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#053B5A] text-white text-[13px] font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2'
                            : `whitespace-nowrap shrink-0 transition-colors ${
                                isActive
                                  ? 'text-[#0D9488] font-semibold'
                                  : 'hover:text-[#053B5A]'
                              }`
                        }
                      >
                        {lang === 'en' ? item.labelEn : item.labelPt}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Social Icons & Language Toggle */}
            <div className="flex items-center gap-3.5 text-slate-500">
              <a
                href="https://www.instagram.com/catolicaconsultinglinked"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CCL Instagram"
                className="hover:text-[#053B5A] transition-colors"
              >
                <svg
                  className="w-4 h-4"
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
                aria-label="CCL LinkedIn"
                className="hover:text-[#053B5A] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <span className="h-3.5 w-px bg-slate-200 mx-0.5" aria-hidden="true" />

              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`pb-0.5 cursor-pointer transition-colors ${
                    lang === 'en'
                      ? 'text-[#053B5A] border-b-2 border-[#0D9488]'
                      : 'text-slate-400 hover:text-[#053B5A]'
                  }`}
                >
                  EN
                </button>
                <span className="text-slate-300">/</span>
                <button
                  type="button"
                  onClick={() => setLang('pt')}
                  className={`pb-0.5 cursor-pointer transition-colors ${
                    lang === 'pt'
                      ? 'text-[#053B5A] border-b-2 border-[#0D9488]'
                      : 'text-slate-400 hover:text-[#053B5A]'
                  }`}
                >
                  PT
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Language Switcher + Morphing Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switcher"
              aria-hidden={mobileMenuOpen}
              className={`flex items-center gap-1 text-xs font-semibold transition-opacity duration-200 motion-reduce:transition-none ${
                mobileMenuOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <button
                type="button"
                tabIndex={mobileMenuOpen ? -1 : undefined}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-1 py-1 cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'text-[#0D9488]'
                    : 'text-slate-400 hover:text-[#053B5A]'
                }`}
              >
                EN
              </button>
              <span className="text-slate-300 select-none" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                tabIndex={mobileMenuOpen ? -1 : undefined}
                onClick={() => setLang('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-1 py-1 cursor-pointer transition-colors ${
                  lang === 'pt'
                    ? 'text-[#0D9488]'
                    : 'text-slate-400 hover:text-[#053B5A]'
                }`}
              >
                PT
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen
                  ? lang === 'pt'
                    ? 'Fechar menu de navegação'
                    : 'Close navigation menu'
                  : lang === 'pt'
                    ? 'Abrir menu de navegação'
                    : 'Open navigation menu'
              }
              className="w-11 h-11 min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7FD1C1]"
            >
              <span
                aria-hidden="true"
                data-menu-open={mobileMenuOpen ? 'true' : 'false'}
                className="relative block w-[22px] h-[16px]"
              >
                <span className="mobile-menu-hamburger-line mobile-menu-hamburger-line--top" />
                <span className="mobile-menu-hamburger-line mobile-menu-hamburger-line--mid" />
                <span className="mobile-menu-hamburger-line mobile-menu-hamburger-line--bottom" />
              </span>
            </button>
          </div>
        </div>

      </header>

      <MobileFullScreenMenu
        isOpen={mobileMenuOpen}
        activeNav={activeNav}
        lang={lang}
        onSetLang={setLang}
        onNavigate={handleNavigate}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Page Content Wrapper */}
      <div className="flex-1 flex flex-col bg-[#F2F6F8]">
      <Suspense fallback={<div className="flex-1 bg-[#F2F6F8] min-h-[60vh]" />}>
      {isHomePage ? (
        <main
          id="home"
          className="flex-1 flex flex-col w-full bg-[#F2F6F8] bg-[radial-gradient(65%_50%_at_50%_0%,rgba(5,59,90,0.055),transparent_72%)] overflow-x-hidden"
        >
          {/* Centered institutional introduction */}
          <div className="w-full max-w-3xl mx-auto px-6 pt-12 pb-7 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12 flex flex-col items-center justify-center text-center">
            <h1
              className="text-[36px] leading-[1.14] sm:text-5xl lg:text-[58px] sm:leading-[1.1] font-extrabold tracking-tight text-[#053B5A] text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'pt'
                ? 'Jovens Consultores, Soluções Inovadoras'
                : 'Young Consultants, Fresh Solutions'}
            </h1>
            <a
              href="#contact"
              onClick={handleGoContact}
              className="mt-7 sm:mt-10 inline-flex items-center justify-center min-h-[52px] px-10 py-3.5 rounded-full bg-[#053B5A] text-white text-sm sm:text-base font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
            >
              {lang === 'pt' ? 'Contacte-nos' : 'Contact Us'}
            </a>
          </div>

          <HomeHeroCarousel
            onExploreStrategicPlan={handleOpenStrategicPlan}
            onExploreMarketResearch={handleOpenMarketResearch}
            onExploreProcessOptimisation={handleOpenProcessOptimisation}
            onExploreBusinessFinancialPlan={handleOpenBusinessFinancialPlan}
          />

          <section
            aria-labelledby="our-partners-heading"
            className="w-full py-7 sm:py-12 bg-white shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)]"
          >
            <h2
              id="our-partners-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A] text-center px-6 mb-5 sm:mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'pt' ? 'Os Nossos Parceiros' : 'Our Partners'}
            </h2>
            <div className="partners-marquee relative w-full overflow-hidden py-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-white to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-white to-transparent"
              />
              <div className="partners-marquee-track">
                <div className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0">
                  {PARTNER_MARQUEE_REPEATS.map((repeatIndex) =>
                    PARTNER_LOGOS.map((logo) => (
                      <img
                        key={`a-${repeatIndex}-${logo.alt}`}
                        src={logo.src}
                        alt={repeatIndex === 0 ? logo.alt : ''}
                        aria-hidden={repeatIndex === 0 ? undefined : true}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-[42px] sm:h-[46px] w-auto max-w-[180px] sm:max-w-[220px] shrink-0 object-contain select-none"
                      />
                    ))
                  )}
                </div>
                <div
                  aria-hidden="true"
                  className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0"
                >
                  {PARTNER_MARQUEE_REPEATS.map((repeatIndex) =>
                    PARTNER_LOGOS.map((logo) => (
                      <img
                        key={`b-${repeatIndex}-${logo.alt}`}
                        src={logo.src}
                        alt=""
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-[42px] sm:h-[46px] w-auto max-w-[180px] sm:max-w-[220px] shrink-0 object-contain select-none"
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>

          <PastEventsSection onSelectEvent={handleOpenEvent} />
        </main>
      ) : isStrategicPlanPage ? (
        <StrategicPlanPage onNavigateContact={handleGoContact} />
      ) : isMarketResearchPage ? (
        <MarketResearchPage onNavigateContact={handleGoContact} />
      ) : isProcessOptimisationPage ? (
        <ProcessOptimisationPage onNavigateContact={handleGoContact} />
      ) : isBusinessFinancialPlanPage ? (
        <BusinessFinancialPlanPage onNavigateContact={handleGoContact} />
      ) : isCookiePolicyPage ? (
        <CookiePolicyPage
          lang={lang}
          onOpenCookieSettings={handleOpenCookieSettings}
        />
      ) : activeEvent ? (
        <EventDetailPage
          event={activeEvent}
          onBackToHomeEvents={handleBackToHomeEvents}
        />
      ) : isClientsPage ? (
        <ClientsPage lang={lang} onNavigateContact={handleGoContact} />
      ) : isServicesPage ? (
        <ServicesPage onNavigateContact={handleGoContact} />
      ) : isContactPage ? (
        <ContactPage />
      ) : activeMemberProfile ? (
        <MemberProfilePage
          member={activeMemberProfile}
          lang={lang}
          onBackToTeam={handleBackToTeam}
        />
      ) : isTeamPage ? (
        <main id="team" className="flex-1 bg-[#F2F6F8]">
          {/* 1. Header Section matching About Us CCL navy hero */}
          <section className="bg-[#053B5A] text-white text-center px-6 py-6 sm:py-8">
            <div className="max-w-2xl mx-auto">
              <h1
                className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'pt' ? 'Conheça a Nossa Equipa' : 'Meet Our Team'}
              </h1>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#2DD4BF] leading-relaxed">
                {lang === 'pt'
                  ? 'As Pessoas por Detrás do Nosso Trabalho'
                  : 'The People Behind the Work'}
              </p>
            </div>
          </section>

          <div className="max-w-5xl mx-auto px-5 sm:px-6 py-7 sm:py-16">

            {/* 2. President (Top Tier - 1 Full-Width Featured Card) */}
            <section
              aria-label={lang === 'pt' ? 'Presidente' : 'President'}
              className="mb-7 sm:mb-12"
            >
              <article className="group relative w-full rounded-xl bg-[#053B5A] text-white px-5 pt-5 pb-9 sm:p-8 flex items-center gap-4 sm:gap-8 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.22)] transition-all duration-200 hover:bg-[#07486D] hover:shadow-[0_22px_52px_-12px_rgba(5,59,90,0.3)] active:scale-[0.99]">
                {/* Full-card link switches view to the President's dedicated profile page in the same tab */}
                <a
                  href={`#member=${PRESIDENT.slug}`}
                  onClick={(e) => handleOpenMemberProfile(PRESIDENT.slug, e)}
                  aria-label={
                    lang === 'pt'
                      ? `Ver perfil de ${PRESIDENT.name}`
                      : `View ${PRESIDENT.name}'s profile`
                  }
                  className="absolute inset-0 z-10 rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
                />
                <div className="w-24 h-24 sm:w-40 sm:h-40 rounded-full overflow-hidden shrink-0 border border-white/20 bg-[#042A40]">
                  <img
                    src={PRESIDENT.photo}
                    alt={`${PRESIDENT.name}, ${lang === 'pt' ? PRESIDENT.titlePt : PRESIDENT.title}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${PRESIDENT.photoClassName ?? ''}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#2DD4BF]">
                    {lang === 'pt' ? PRESIDENT.titlePt : PRESIDENT.title}
                  </p>
                  <h2
                    className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {PRESIDENT.name}
                  </h2>
                </div>
                {/* Independent LinkedIn link kept in exact bottom-right corner */}
                <a
                  href={PRESIDENT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={
                    lang === 'pt'
                      ? `Ver ${PRESIDENT.name} no LinkedIn`
                      : `View ${PRESIDENT.name} on LinkedIn`
                  }
                  className="absolute bottom-[6px] right-[8px] z-20 p-1 rounded-md opacity-90 hover:opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    className="w-4 h-4 select-none block"
                  >
                    <rect width="24" height="24" rx="3.5" fill="#FFFFFF" />
                    <path
                      d="M7.5 18.5H4.75V9.75H7.5V18.5ZM6.12 8.55C5.24 8.55 4.53 7.83 4.53 6.95C4.53 6.07 5.24 5.36 6.12 5.36C7 5.36 7.72 6.07 7.72 6.95C7.72 7.83 7 8.55 6.12 8.55ZM19.25 18.5H16.5V14.23C16.5 13.21 16.48 11.9 15.08 11.9C13.66 11.9 13.44 13.01 13.44 14.16V18.5H10.69V9.75H13.33V10.94H13.37C13.74 10.24 14.64 9.5 15.98 9.5C18.77 9.5 19.25 11.34 19.25 13.73V18.5Z"
                      fill="#053B5A"
                    />
                  </svg>
                </a>
              </article>
            </section>

            {/* 3. Vice Presidents (Middle Tier - 2-Column Grid) */}
            <section aria-labelledby="vice-presidents-heading" className="mb-7 sm:mb-12">
              <h2
                id="vice-presidents-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A] text-center mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'pt' ? 'Vice-Presidentes' : 'Vice Presidents'}
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 items-stretch">
                {VICE_PRESIDENTS.map((vp) => {
                  const vpRole = lang === 'pt' ? vp.titlePt : vp.title;
                  return (
                    <article
                      key={vp.slug}
                      className="group relative h-full rounded-xl px-4 pt-4 pb-9 sm:px-8 sm:pt-8 sm:pb-10 bg-white flex flex-col items-center text-center shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] transition-all duration-200 hover:shadow-[0_12px_28px_-6px_rgba(5,59,90,0.14)] active:scale-[0.98]"
                    >
                      {/* Full-card link switches view to the Vice President's dedicated profile page in the same tab */}
                      <a
                        href={`#member=${vp.slug}`}
                        onClick={(e) => handleOpenMemberProfile(vp.slug, e)}
                        aria-label={
                          lang === 'pt'
                            ? `Ver perfil de ${vp.name}`
                            : `View ${vp.name}'s profile`
                        }
                        className="absolute inset-0 z-10 rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
                      />
                      <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[#053B5A]/10 bg-[#F2F6F8] mb-3 sm:mb-4 shrink-0">
                        <img
                          src={vp.photo}
                          alt={`${vp.name}, ${vpRole}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${vp.photoClassName ?? ''}`}
                        />
                      </div>
                      <h3
                        className="text-[15px] sm:text-lg font-bold leading-snug text-[#053B5A] text-balance"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {vp.name}
                      </h3>
                      <p className="mt-auto pt-1.5 text-xs sm:text-sm font-medium leading-snug text-slate-600 text-balance">
                        {vpRole}
                      </p>
                      {/* Independent LinkedIn link kept in exact bottom-right corner */}
                      {vp.linkedinUrl && (
                        <a
                          href={vp.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={
                            lang === 'pt'
                              ? `Ver ${vp.name} no LinkedIn`
                              : `View ${vp.name} on LinkedIn`
                          }
                          className="absolute bottom-[6px] right-[8px] z-20 p-1 rounded-md opacity-90 hover:opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="w-4 h-4 select-none block"
                          >
                            <rect width="24" height="24" rx="3.5" fill="#053B5A" />
                            <path
                              d="M7.5 18.5H4.75V9.75H7.5V18.5ZM6.12 8.55C5.24 8.55 4.53 7.83 4.53 6.95C4.53 6.07 5.24 5.36 6.12 5.36C7 5.36 7.72 6.07 7.72 6.95C7.72 7.83 7 8.55 6.12 8.55ZM19.25 18.5H16.5V14.23C16.5 13.21 16.48 11.9 15.08 11.9C13.66 11.9 13.44 13.01 13.44 14.16V18.5H10.69V9.75H13.33V10.94H13.37C13.74 10.24 14.64 9.5 15.98 9.5C18.77 9.5 19.25 11.34 19.25 13.73V18.5Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </a>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 4. Board of Directors (Bottom Tier - 2x2 Grid on Mobile, 4 Columns on Desktop) */}
            <section aria-labelledby="board-of-directors-heading">
              <h2
                id="board-of-directors-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A] text-center mb-4 sm:mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'pt' ? 'Direção' : 'Board of Directors'}
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
                {DEPARTMENT_LEADERS.map((leader) => {
                  const deptLabel = lang === 'pt' ? leader.departmentPt : leader.department;
                  return (
                    <article
                      key={leader.slug}
                      className="group relative h-full rounded-xl px-2.5 pt-4 pb-9 sm:px-6 sm:pt-6 sm:pb-10 bg-white flex flex-col items-center text-center shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] transition-all duration-200 hover:shadow-[0_12px_28px_-6px_rgba(5,59,90,0.14)] active:scale-[0.98]"
                    >
                      {/* Full-card link switches view to the Director's dedicated profile page in the same tab */}
                      <a
                        href={`#member=${leader.slug}`}
                        onClick={(e) => handleOpenMemberProfile(leader.slug, e)}
                        aria-label={
                          lang === 'pt'
                            ? `Ver perfil de ${leader.name}`
                            : `View ${leader.name}'s profile`
                        }
                        className="absolute inset-0 z-10 rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
                      />
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-[#053B5A]/10 bg-[#F2F6F8] mb-3 shrink-0">
                        <img
                          src={leader.photo}
                          alt={`${leader.name}, ${deptLabel}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${leader.photoClassName ?? ''}`}
                        />
                      </div>
                      <h3
                        className="text-[13px] sm:text-base font-bold leading-snug text-[#053B5A] whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {leader.name}
                      </h3>
                      <p className="mt-auto pt-1.5 text-xs sm:text-sm font-medium leading-snug text-slate-600 text-balance">
                        {deptLabel}
                      </p>
                      {/* Independent LinkedIn link kept in exact bottom-right corner */}
                      {leader.linkedinUrl && (
                        <a
                          href={leader.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={
                            lang === 'pt'
                              ? `Ver ${leader.name} no LinkedIn`
                              : `View ${leader.name} on LinkedIn`
                          }
                          className="absolute bottom-[6px] right-[8px] z-20 p-1 rounded-md opacity-90 hover:opacity-100 hover:scale-110 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A]"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="w-4 h-4 select-none block"
                          >
                            <rect width="24" height="24" rx="3.5" fill="#053B5A" />
                            <path
                              d="M7.5 18.5H4.75V9.75H7.5V18.5ZM6.12 8.55C5.24 8.55 4.53 7.83 4.53 6.95C4.53 6.07 5.24 5.36 6.12 5.36C7 5.36 7.72 6.07 7.72 6.95C7.72 7.83 7 8.55 6.12 8.55ZM19.25 18.5H16.5V14.23C16.5 13.21 16.48 11.9 15.08 11.9C13.66 11.9 13.44 13.01 13.44 14.16V18.5H10.69V9.75H13.33V10.94H13.37C13.74 10.24 14.64 9.5 15.98 9.5C18.77 9.5 19.25 11.34 19.25 13.73V18.5Z"
                              fill="#FFFFFF"
                            />
                          </svg>
                        </a>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      ) : isAboutPage ? (
        <main id="about" className="flex-1 bg-[#F2F6F8]">
          <section className="bg-[#053B5A] text-white text-center px-6 py-6 sm:py-8">
            <div className="max-w-3xl mx-auto">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
                {lang === 'en' ? 'About Us' : 'Sobre Nós'}
              </p>
              <h1
                className="mt-2 text-base sm:text-lg leading-snug font-semibold tracking-tight text-white max-w-lg mx-auto text-balance"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'pt'
                  ? 'A única Júnior Empresa da Católica Lisbon SBE, dedicada à consultoria de gestão liderada por estudantes.'
                  : 'Católica Lisbon SBE’s only Junior Enterprise, delivering student-led management consulting.'}
              </h1>
            </div>
          </section>
          <section
            aria-labelledby="journey-so-far-heading"
            className="relative overflow-hidden border-t border-white/10 px-5 sm:px-6 py-8 sm:py-16 bg-gradient-to-b from-[#062C44] via-[#053B5A] to-[#0A4D5E]"
          >
            {/* Subtle CSS-only ambient background decorations */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden select-none"
            >
              <div className="absolute -top-20 -left-24 w-72 h-72 sm:w-[420px] sm:h-[420px] rounded-full bg-[#2DD4BF]/[0.09] blur-[80px] sm:blur-[100px]" />
              <div className="absolute top-[38%] -right-24 w-64 h-64 sm:w-[380px] sm:h-[380px] rounded-full bg-[#0D9488]/[0.11] blur-[75px] sm:blur-[95px]" />
              <div className="absolute -bottom-24 left-[8%] w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full bg-[#3FA796]/[0.09] blur-[85px] sm:blur-[105px]" />
              <div className="absolute -top-12 -right-16 w-48 h-48 sm:w-80 sm:h-80 rounded-full border border-[#2DD4BF]/[0.09]" />
              <div className="absolute top-[52%] -left-20 w-44 h-44 sm:w-72 sm:h-72 rounded-full border border-white/[0.06]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <h2
                id="journey-so-far-heading"
                className="text-xl sm:text-2xl font-bold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'pt' ? 'O Nosso Percurso' : 'Journey so far'}
              </h2>
              <JourneyTimeline />
            </div>
          </section>
          <JuniorEnterprisesSection />
          <AdvisoryBoardSection />
        </main>
      ) : (
        <main id="home" className="flex-1 flex items-center justify-center px-6 py-10 sm:py-20 bg-[#F2F6F8]">
          <div className="max-w-2xl mx-auto text-center">
            <h1
              className="text-4xl font-extrabold tracking-tight text-[#053B5A] sm:text-5xl mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'pt'
                ? 'Jovens Consultores, Soluções Inovadoras.'
                : 'Young Consultants, Fresh Solutions.'}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              {lang === 'pt'
                ? 'A Católica Consulting Linked (CCL) é uma organização de consultoria gerida por estudantes, dedicada a entregar soluções empresariais práticas, inovadoras e à medida das organizações, enquanto desenvolve a próxima geração de talento em consultoria.'
                : 'Católica Consulting Linked (CCL) is a student-run consulting organization dedicated to delivering practical, innovative, and tailored business solutions to organizations while developing the next generation of consulting talent.'}
            </p>
            <div>
              <a
                href="#contact"
                onClick={handleGoContact}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer"
              >
                {lang === 'en' ? 'Contact Us' : 'Contacte-nos'}
              </a>
            </div>
          </div>
        </main>
      )}
      </Suspense>

      {showFloatingContact && (
        <div className="md:hidden sticky bottom-5 z-30 mb-5 flex justify-end pr-5 pointer-events-none">
          <a
            href="#contact"
            onClick={handleGoContact}
            className="pointer-events-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide ring-1 ring-white/25 shadow-lg shadow-[#053B5A]/30 hover:bg-[#0D9488] active:scale-[0.97] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2"
          >
            {lang === 'pt' ? 'Contacte-nos' : 'Contact Us'}
          </a>
        </div>
      )}
      </div>

      {/* Next page link directly above footer */}
      {!isCookiePolicyPage &&
        !isStrategicPlanPage &&
        !isMarketResearchPage &&
        !isProcessOptimisationPage &&
        !isBusinessFinancialPlanPage &&
        !activeEvent &&
        (() => {
        let memberPrevOverride: NextPageOverride | undefined;
        let memberNextOverride: NextPageOverride | undefined;

        if (activeMemberProfile) {
          const memberIndex = ORDERED_MEMBER_PROFILES.findIndex(
            (member) => member.slug === activeMemberProfile.slug
          );
          if (memberIndex > 0) {
            const prevMember = ORDERED_MEMBER_PROFILES[memberIndex - 1];
            memberPrevOverride = {
              href: `#member=${prevMember.slug}`,
              labelEn: prevMember.title,
              labelPt: prevMember.titlePt,
              onClick: (e) => handleOpenMemberProfile(prevMember.slug, e),
            };
          }
          if (memberIndex !== -1 && memberIndex < ORDERED_MEMBER_PROFILES.length - 1) {
            const nextMember = ORDERED_MEMBER_PROFILES[memberIndex + 1];
            memberNextOverride = {
              href: `#member=${nextMember.slug}`,
              labelEn: nextMember.title,
              labelPt: nextMember.titlePt,
              onClick: (e) => handleOpenMemberProfile(nextMember.slug, e),
            };
          } else if (memberIndex === ORDERED_MEMBER_PROFILES.length - 1) {
            memberNextOverride = {
              href: '#contact',
              labelEn: 'Contact Us',
              labelPt: 'Contacte-nos',
              onClick: (e) => handleGoContact(e),
            };
          }
        }

        return (
          <NextPageBanner
            currentPage={activeNav}
            lang={lang}
            onNavigate={handleNavigate}
            splitLayout={Boolean(activeMemberProfile)}
            previous={memberPrevOverride}
            override={memberNextOverride}
          />
        );
      })()}

      {/* Footer matching CCL dark navy reference */}
      <footer className="bg-[#081E32] text-white border-t border-white/10 px-6 py-8 sm:py-14">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-10 pb-7 sm:pb-10">
            {/* Brand Column */}
            <div>
              <a
                href="#clients"
                onClick={() => handleNavigate('clients')}
                aria-label="Católica Consulting Linked"
                className="inline-block"
              >
                <CclBrandLockup variant="light" />
              </a>
              <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                {lang === 'en'
                  ? "Católica Lisbon's gateway to real consulting. Young consultants delivering fresh solutions to real businesses."
                  : 'A porta de entrada da Católica Lisbon para a consultoria real. Jovens consultores a entregar soluções inovadoras a empresas reais.'}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/catolicaconsultinglinked"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0D9488] text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    className="w-4 h-4"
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
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0D9488] text-white flex items-center justify-center transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Info Column */}
            <div>
              <h2 className="text-sm font-semibold text-white">
                {lang === 'en' ? 'Contact Info' : 'Contactos'}
              </h2>
              <ul className="mt-4 space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-4 h-4 text-[#14B8A6] mt-0.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Caminho+de+Palma+de+Cima%2C+1649-023+Lisboa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Caminho de Palma de Cima,
                    <br />
                    1649-023 Lisboa, Portugal
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-[#14B8A6] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <a
                    href="mailto:geral@catolicaconsultinglinked.pt"
                    className="hover:text-white transition-colors"
                  >
                    geral@catolicaconsultinglinked.pt
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-[#14B8A6] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a
                    href="tel:+351912345678"
                    className="hover:text-white transition-colors"
                  >
                    +351 912 345 678
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-xs text-slate-500">
            <span>
              {lang === 'en'
                ? '© 2026 Católica Consulting Linked. All rights reserved.'
                : '© 2026 Católica Consulting Linked. Todos os direitos reservados.'}
            </span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              ·
            </span>
            <div className="flex items-center gap-3">
              <a
                href="#cookie-policy"
                onClick={handleGoCookiePolicy}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Cookie Policy' : 'Política de Cookies'}
              </a>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={handleOpenCookieSettings}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Cookie Settings' : 'Definições de Cookies'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <CookieConsentUI
        lang={lang}
        showBanner={cookieConsent === null}
        preferencesOpen={cookiePreferencesOpen}
        currentAnalyticsConsent={analyticsConsented}
        onAcceptAll={handleAcceptAllCookies}
        onRejectNonEssential={handleRejectNonEssentialCookies}
        onSavePreferences={handleSaveCookiePreferences}
        onOpenPreferences={handleOpenCookieSettings}
        onClosePreferences={() => setCookiePreferencesOpen(false)}
        onOpenCookiePolicy={handleGoCookiePolicy}
      />
    </div>
  );
}
