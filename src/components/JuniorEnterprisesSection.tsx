import { useLanguage, type Language } from '../context/LanguageContext';
import { JuniorEnterprisesScrollMap } from './JuniorEnterprisesScrollMap';

const JE_PORTUGAL_LOGO_SRC =
  `${import.meta.env.BASE_URL}assets/aistudio/client-junior-enterprise-europe_1768eb29.svg`;

export function JuniorEnterprisesSection({ lang: langProp }: { lang?: Language } = {}) {
  const { lang: contextLang } = useLanguage();
  const lang = langProp ?? contextLang;

  return (
    <section
      aria-labelledby="je-portugal-heading"
      className="py-7 sm:py-16 bg-white"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6">
        <h2
          id="je-portugal-heading"
          className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A] text-center"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Junior Enterprises Portugal
        </h2>

        {/* Logo + description side-by-side (>= 360px), stacked centered on < 360px */}
        <div className="mt-5 sm:mt-8 max-w-2xl mx-auto flex flex-col items-center text-center min-[360px]:flex-row min-[360px]:items-center min-[360px]:text-left gap-4 sm:gap-8">
          <img
            src={JE_PORTUGAL_LOGO_SRC}
            alt={
              lang === 'pt'
                ? 'Logótipo da Junior Enterprises Portugal'
                : 'Junior Enterprises Portugal logo'
            }
            referrerPolicy="no-referrer"
            className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 object-contain select-none"
          />
          <p className="min-w-0 flex-1 text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'pt'
              ? 'Organização sem fins lucrativos gerida por estudantes universitários que presta serviços profissionais a empresas e outras organizações, permitindo aos seus membros desenvolver competências práticas e ganhar experiência real no mundo empresarial.'
              : 'Non-profit organization run by university students that provide professional services to companies and other organizations, allowing its members to develop practical skills and gain real-world business experience.'}
          </p>
        </div>
      </div>

      {/* Full-width pinned scroll-driven World -> Europe -> Portugal map */}
      <JuniorEnterprisesScrollMap lang={lang} />
    </section>
  );
}
