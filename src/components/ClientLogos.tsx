import { CLIENTS, type ClientId } from '../data/clients';

const CCL_REAL_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/catolicaconsultinglinked_logo_46ffbe0c.jpeg`;

/**
 * Official Católica Consulting Linked (CCL) logo image.
 * - On white surfaces (`variant="color"`): renders the real full-color navy & teal mark cleanly blended.
 * - On dark navy surfaces (`variant="white"`): renders the exact real mark in crisp pure white with transparent background.
 */
export function CclEmblemSvg({
  className = 'w-12 h-12',
  variant = 'white',
}: {
  className?: string;
  variant?: 'white' | 'color' | 'circle';
}) {
  if (variant === 'color') {
    return (
      <img
        src={CCL_REAL_LOGO_SRC}
        alt="Católica Consulting Linked"
        referrerPolicy="no-referrer"
        className={`object-contain select-none mix-blend-multiply ${className}`}
      />
    );
  }

  return (
    <img
      src={CCL_REAL_LOGO_SRC}
      alt="Católica Consulting Linked"
      referrerPolicy="no-referrer"
      className={`object-contain select-none [filter:grayscale(1)_brightness(1.55)_contrast(6)_invert(1)] mix-blend-screen ${className}`}
    />
  );
}

/** Official CCL horizontal lockup: real CCL logo + stacked Católica / Consulting / Linked */
export function CclBrandLockup({
  variant = 'dark',
  onDarkOverlay = false,
}: {
  variant?: 'dark' | 'light';
  onDarkOverlay?: boolean;
}) {
  const isLight = variant === 'light';
  const showWhiteText = isLight || onDarkOverlay;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {isLight ? (
        <CclEmblemSvg variant="white" className="w-8 h-8 shrink-0" />
      ) : (
        <span
          data-on-dark={onDarkOverlay ? 'true' : 'false'}
          className={`mobile-menu-logo-transition w-9 h-9 -my-0.5 rounded-lg flex items-center justify-center p-1 shrink-0 ${
            onDarkOverlay ? 'bg-white shadow-xs' : 'bg-transparent'
          }`}
        >
          <CclEmblemSvg variant="color" className="w-7 h-7 shrink-0" />
        </span>
      )}
      <span className="flex flex-col text-left leading-[1.06]">
        <span
          data-on-dark={onDarkOverlay ? 'true' : 'false'}
          className={`mobile-menu-logo-transition text-[11px] font-bold tracking-tight ${
            showWhiteText ? 'text-white' : 'text-[#053B5A]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Católica
        </span>
        <span
          data-on-dark={onDarkOverlay ? 'true' : 'false'}
          className={`mobile-menu-logo-transition text-[11px] font-bold tracking-tight ${
            showWhiteText ? 'text-white' : 'text-[#053B5A]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Consulting
        </span>
        <span
          data-on-dark={onDarkOverlay ? 'true' : 'false'}
          className={`mobile-menu-logo-transition text-[10.5px] font-medium tracking-tight ${
            showWhiteText ? 'text-white/85' : 'text-[#053B5A]/80'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Linked
        </span>
      </span>
    </span>
  );
}

/** Optically balanced sizing classes per real client logo aspect ratio */
const LOGO_SIZE_CLASSES: Record<
  Exclude<ClientId, 'oceanario'>,
  { desktop: string; mobile: string }
> = {
  volkswagen: {
    desktop: 'h-10 sm:h-11 w-auto max-w-[52px]',
    mobile: 'h-8 w-auto max-w-[36px]',
  },
  big: {
    desktop: 'h-7 sm:h-8 w-auto max-w-[116px]',
    mobile: 'h-5 w-auto max-w-[78px]',
  },
  novobanco: {
    desktop: 'h-4 sm:h-[18px] w-auto max-w-[118px]',
    mobile: 'h-3 w-auto max-w-[78px]',
  },
  timestamp: {
    desktop: 'h-4 sm:h-[18px] w-auto max-w-[114px]',
    mobile: 'h-3 w-auto max-w-[74px]',
  },
  winestone: {
    desktop: 'h-9 sm:h-10 w-auto max-w-[106px]',
    mobile: 'h-7 w-auto max-w-[72px]',
  },
  move: {
    desktop: 'h-5 sm:h-6 w-auto max-w-[100px]',
    mobile: 'h-4 w-auto max-w-[68px]',
  },
  comparaja: {
    desktop: 'h-5 sm:h-[22px] w-auto max-w-[118px]',
    mobile: 'h-3.5 w-auto max-w-[78px]',
  },
  pestana: {
    desktop: 'h-9 sm:h-10 w-auto max-w-[92px]',
    mobile: 'h-7 w-auto max-w-[62px]',
  },
  'hospital-santa-maria': {
    desktop: 'h-7 sm:h-8 w-auto max-w-[126px]',
    mobile: 'h-5 w-auto max-w-[84px]',
  },
};

/**
 * Color treatments for each client logo on the light (#FFFFFF / #F2F6F8) About Us-matched canvas.
 * All real SVG assets render cleanly in their authentic brand colors with subtle crispness tuning.
 */
const LOGO_COLOR_CLASSES: Record<Exclude<ClientId, 'oceanario'>, string> = {
  volkswagen: '',
  big: '',
  novobanco: '',
  timestamp: '',
  winestone: '',
  move: '',
  comparaja: '',
  pestana: '',
  'hospital-santa-maria': '',
};

/**
 * Renders the real uploaded SVG logo files in full authentic brand color on the light canvas.
 */
export function ClientLogo({
  id,
  compact = false,
}: {
  id: ClientId;
  compact?: boolean;
}) {
  if (id === 'oceanario') {
    return (
      <div className="flex flex-col items-center text-[#0284C7]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={compact ? 'w-6 h-6 mb-0.5' : 'w-8 h-8 mb-1'}
          aria-hidden="true"
        >
          <defs>
            <clipPath id={compact ? 'ocean-clip-m' : 'ocean-clip-d'}>
              <circle cx="20" cy="20" r="16" />
            </clipPath>
          </defs>
          <circle
            cx="20"
            cy="20"
            r="16"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeOpacity="0.9"
          />
          <g clipPath={`url(#${compact ? 'ocean-clip-m' : 'ocean-clip-d'})`}>
            <path d="M2 10C10 7 18 13 26 10C32 8 36 9 40 10" stroke="#38BDF8" strokeWidth="2.2" />
            <path d="M2 16C10 13 18 19 26 16C32 14 36 15 40 16" stroke="#0284C7" strokeWidth="2.4" />
            <path d="M2 22C10 19 18 25 26 22C32 20 36 21 40 22" stroke="#0369A1" strokeWidth="2.4" />
            <path d="M2 28C10 25 18 31 26 28C32 26 36 27 40 28" stroke="#0284C7" strokeWidth="2.2" />
            <path d="M2 34C10 31 18 37 26 34C32 32 36 33 40 34" stroke="#053B5A" strokeWidth="1.8" />
          </g>
        </svg>
        <span
          className={
            compact
              ? 'text-[6px] font-medium tracking-[0.06em] text-[#053B5A] leading-none whitespace-nowrap'
              : 'text-[8px] font-medium tracking-[0.08em] text-[#053B5A] leading-none whitespace-nowrap'
          }
        >
          Oceanário de Lisboa
        </span>
      </div>
    );
  }

  const client = CLIENTS.find((c) => c.id === id);
  const sizeClass = compact
    ? LOGO_SIZE_CLASSES[id].mobile
    : LOGO_SIZE_CLASSES[id].desktop;
  const colorClass = LOGO_COLOR_CLASSES[id];

  return (
    <img
      src={client?.logoSrc}
      alt={client?.name ?? id}
      referrerPolicy="no-referrer"
      className={`${sizeClass} ${colorClass} object-contain select-none`}
    />
  );
}
