import type { MouseEvent } from 'react';
import type { Language } from '../context/LanguageContext';

export type MemberProfileData = {
  slug: string;
  name: string;
  title: string;
  titlePt: string;
  photo: string;
  photoClassName?: string;
  linkedinUrl: string;
  location: string;
  locationPt?: string;
  email?: string;
  bio: string;
  bioPt?: string;
};

type MemberProfilePageProps = {
  member: MemberProfileData;
  lang: Language;
  onBackToTeam: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export function MemberProfilePage({
  member,
  lang,
  onBackToTeam,
}: MemberProfilePageProps) {
  const isPt = lang === 'pt';
  const role = isPt ? member.titlePt : member.title;
  const locationText = isPt ? (member.locationPt ?? member.location) : member.location;
  const bioText = isPt ? (member.bioPt ?? member.bio) : member.bio;
  const bioParagraphs = bioText
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main
      id="member-profile"
      className="flex-1 w-full bg-gradient-to-b from-[#EBF2F6] via-[#F2F6F8] to-[#F7FAFC] text-[#053B5A]"
    >
      <section
        aria-label={isPt ? `Perfil de ${member.name}` : `${member.name} profile`}
        className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-16 lg:py-20"
      >
        <div className="mb-8 sm:mb-12">
          <a
            href="#team"
            onClick={onBackToTeam}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 -ml-1 rounded-full bg-white/80 hover:bg-white border border-[#053B5A]/12 text-xs sm:text-sm font-semibold text-[#053B5A] hover:text-[#0D9488] shadow-xs transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDF4F7]"
          >
            <span aria-hidden="true">←</span>
            <span>{isPt ? 'Voltar à Equipa' : 'Back to Team'}</span>
          </a>
        </div>

        {/* Two-column executive profile layout (~33% left / ~67% right on desktop, stacked on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Left Column (~33% width) */}
          <aside className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-white bg-[#DCE8EE] shadow-[0_16px_38px_-12px_rgba(5,59,90,0.22)] shrink-0">
              <img
                src={member.photo}
                alt={`${member.name}, ${role}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${member.photoClassName ?? 'object-top'}`}
              />
            </div>

            <h1
              className="mt-6 text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#053B5A] leading-tight text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {member.name}
            </h1>

            <p className="mt-2 text-sm sm:text-[15px] font-semibold text-[#0D9488]">
              {role}
            </p>

            {locationText && (
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                {locationText}
              </p>
            )}

            {/* LinkedIn link directly below title */}
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 py-1 text-sm font-semibold text-[#053B5A]/80 hover:text-[#0D9488] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8] rounded"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="24" height="24" rx="3.5" fill="currentColor" />
                  <path
                    d="M7.5 18.5H4.75V9.75H7.5V18.5ZM6.12 8.55C5.24 8.55 4.53 7.83 4.53 6.95C4.53 6.07 5.24 5.36 6.12 5.36C7 5.36 7.72 6.07 7.72 6.95C7.72 7.83 7 8.55 6.12 8.55ZM19.25 18.5H16.5V14.23C16.5 13.21 16.48 11.9 15.08 11.9C13.66 11.9 13.44 13.01 13.44 14.16V18.5H10.69V9.75H13.33V10.94H13.37C13.74 10.24 14.64 9.5 15.98 9.5C18.77 9.5 19.25 11.34 19.25 13.73V18.5Z"
                    fill="#FFFFFF"
                  />
                </svg>
                <span>{isPt ? 'Ver no LinkedIn' : 'View on LinkedIn'}</span>
              </a>
            )}
          </aside>

          {/* Right Column (~67% width): Refined editorial biography */}
          <div className="md:col-span-8 md:pt-2 max-w-prose space-y-4 sm:space-y-5">
            {bioParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-[17px] lg:text-lg leading-relaxed font-normal text-[#053B5A]/90"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
