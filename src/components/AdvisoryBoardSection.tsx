import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export type AdvisoryBoardMember = {
  name: string;
  role: string;
  photo: string;
  photoClassName?: string;
  linkedinUrl: string;
};

export const ADVISORY_BOARD_MEMBERS: AdvisoryBoardMember[] = [
  {
    name: 'Kyryl Jakishyk',
    role: 'Dean for Master Programs at Católica Lisbon',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/kyryl_jakishyk_da2763a1.webp`,
    photoClassName: 'scale-[1.15] origin-[52%_14%]',
    linkedinUrl: 'https://www.linkedin.com/in/lakishyk/',
  },
  {
    name: 'Luís Tribuna',
    role: 'Head of Procurement and Logistics at Católica',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/luis_tribuna_6416532c.webp`,
    linkedinUrl: 'https://www.linkedin.com/in/luistribuna/',
  },
  {
    name: 'Margarida Ramalho',
    role: 'Co-founder and Executive Director at Católica',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/margarida_ramalho_65123208.webp`,
    photoClassName: 'scale-[1.35] origin-[48%_12%]',
    linkedinUrl: 'https://www.linkedin.com/in/margarida-m-ramalho/',
  },
  {
    name: 'Mário Meira',
    role: 'Deputy Director for MSc programs in Finance',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/mario_meira_e8647f98.webp`,
    linkedinUrl: 'https://www.linkedin.com/in/m%C3%A1rio-meira-976b7037/',
  },
  {
    name: 'Nuno Moreira da Cruz',
    role: 'Dean Executive Education at Católica Lisbon',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/nuno_moreira_daefa71e.webp`,
    linkedinUrl: 'https://www.linkedin.com/in/nuno-moreira-da-cruz-0bb5281/',
  },
  {
    name: 'Rute Xavier',
    role: 'Head of Business Consulting at Católica Lisbon',
    photo: `${import.meta.env.BASE_URL}assets/aistudio/rute_xavier_9cd80a5d.webp`,
    photoClassName: 'scale-[1.12] origin-[52%_32%]',
    linkedinUrl: 'https://www.linkedin.com/in/rute-xavier/',
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function MemberAvatar({
  name,
  photo,
  photoClassName,
}: {
  name: string;
  photo: string;
  photoClassName?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-slate-200 bg-slate-100 shrink-0 flex items-center justify-center">
      {imgFailed ? (
        <span
          aria-hidden="true"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {getInitials(name)}
        </span>
      ) : (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover object-top ${photoClassName ?? ''}`}
        />
      )}
    </div>
  );
}

export function AdvisoryBoardSection() {
  const { lang } = useLanguage();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [visibleCards, setVisibleCards] = useState<boolean[]>(() =>
    ADVISORY_BOARD_MEMBERS.map(() => prefersReducedMotion)
  );
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setVisibleCards(ADVISORY_BOARD_MEMBERS.map(() => true));
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    if (mediaQuery.matches || typeof IntersectionObserver === 'undefined') {
      setVisibleCards(ADVISORY_BOARD_MEMBERS.map(() => true));
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-advisor-index'));
            if (!Number.isNaN(index)) {
              setVisibleCards((prev) => {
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
      { threshold: 0.12 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <section
      aria-labelledby="advisory-board-heading"
      className="px-4 sm:px-6 py-7 sm:py-16 bg-[#F2F6F8]"
    >
      <div className="max-w-4xl mx-auto">
        <header className="text-center max-w-xl mx-auto">
          <h2
            id="advisory-board-heading"
            className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'pt' ? 'O Nosso Conselho Consultivo' : 'Our Advisory Board'}
          </h2>
          <p className="mt-2 sm:mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
            {lang === 'pt'
              ? 'Profissionais experientes que orientam o nosso trabalho e desafiam a nossa visão.'
              : 'Experienced professionals who guide our work and challenge our thinking.'}
          </p>
        </header>

        <div className="mt-6 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3.5 sm:gap-6 items-stretch">
          {ADVISORY_BOARD_MEMBERS.map((member, index) => {
            const isVisible = prefersReducedMotion || visibleCards[index];
            return (
              <div
                key={member.name}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-advisor-index={index}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { transitionDelay: `${(index % 3) * 70}ms` }
                }
                className={`h-full ${
                  prefersReducedMotion
                    ? ''
                    : `transition-all duration-500 ease-out ${
                        isVisible
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3'
                      }`
                }`}
              >
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    lang === 'pt'
                      ? `LinkedIn de ${member.name}`
                      : `View ${member.name} on LinkedIn`
                  }
                  className="block h-full group cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2"
                >
                  <article className="relative h-full rounded-xl bg-white px-3 pt-5 pb-10 sm:px-6 sm:pt-6 sm:pb-11 flex flex-col items-center text-center shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] transition-all duration-200 group-hover:shadow-[0_12px_28px_-6px_rgba(5,59,90,0.14)] group-active:scale-[0.98]">
                    <MemberAvatar
                      name={member.name}
                      photo={member.photo}
                      photoClassName={member.photoClassName}
                    />

                    <h3
                      className="mt-3 sm:mt-4 text-[14px] sm:text-[17px] font-bold leading-snug text-[#053B5A] text-balance"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {member.name}
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-[13px] leading-[1.4] text-slate-600 break-words">
                      {member.role}
                    </p>

                    <svg
                      className="absolute bottom-[10px] right-[12px] w-4 h-4 pointer-events-none select-none opacity-90 group-hover:opacity-100 transition-opacity"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <rect width="24" height="24" rx="3.5" fill="#053B5A" />
                      <path
                        d="M7.5 18.5H4.75V9.75H7.5V18.5ZM6.12 8.55C5.24 8.55 4.53 7.83 4.53 6.95C4.53 6.07 5.24 5.36 6.12 5.36C7 5.36 7.72 6.07 7.72 6.95C7.72 7.83 7 8.55 6.12 8.55ZM19.25 18.5H16.5V14.23C16.5 13.21 16.48 11.9 15.08 11.9C13.66 11.9 13.44 13.01 13.44 14.16V18.5H10.69V9.75H13.33V10.94H13.37C13.74 10.24 14.64 9.5 15.98 9.5C18.77 9.5 19.25 11.34 19.25 13.73V18.5Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </article>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
