import type { Language } from '../context/LanguageContext';

type CookiePolicyPageProps = {
  lang: Language;
  onOpenCookieSettings: () => void;
};

export function CookiePolicyPage({
  lang,
  onOpenCookieSettings,
}: CookiePolicyPageProps) {
  const isPt = lang === 'pt';

  return (
    <main id="cookie-policy" className="flex-1 bg-[#F2F6F8] text-[#053B5A]">
      {/* Header Banner matching site pages */}
      <section className="bg-[#053B5A] text-white text-center px-6 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3FA796]">
            {isPt ? 'Privacidade' : 'Privacy'}
          </p>
          <h1
            className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {isPt ? 'Política de Cookies' : 'Cookie Policy'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/75">
            {isPt
              ? 'Última atualização: 8 de dezembro de 2026'
              : 'Last updated: December 8, 2026'}
          </p>
        </div>
      </section>

      <section
        aria-label={isPt ? 'Detalhes da Política de Cookies' : 'Cookie Policy Details'}
        className="max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-14"
      >
        <div className="rounded-2xl bg-white p-6 sm:p-10 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.12)] space-y-7">
          {/* 1. What cookies are */}
          <div>
            <h2
              className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isPt ? 'O que são cookies?' : 'What are cookies?'}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              {isPt
                ? 'Cookies e tecnologias semelhantes de armazenamento no navegador são pequenos ficheiros guardados no seu dispositivo quando visita um site. Servem para lembrar as suas preferências e, caso autorize, ajudar-nos a compreender como o site é utilizado.'
                : 'Cookies and similar browser storage technologies are small files stored on your device when you visit a website. They help remember your preferences and, if you choose to allow them, help us understand how the website is used.'}
            </p>
          </div>

          {/* 2. Essential cookies */}
          <div>
            <h2
              className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isPt ? 'Cookies essenciais' : 'Essential cookies'}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              {isPt
                ? 'Estes dados são estritamente necessários para o correto funcionamento do site e estão sempre ativos. Guardamos no armazenamento local do seu navegador a sua preferência de idioma (EN ou PT) e a sua escolha de consentimento de cookies.'
                : 'These items are strictly necessary for the website to work properly and are always active. We store your language preference (EN or PT) and your cookie consent choice in your browser storage.'}
            </p>
          </div>

          {/* 3. Analytics cookies */}
          <div>
            <h2
              className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isPt ? 'Cookies de análise' : 'Analytics cookies'}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              {isPt
                ? 'Apenas com o seu consentimento, utilizamos o Google Analytics 4 (fornecido pela Google) para recolher estatísticas agregadas sobre páginas visitadas e interações no site. Este serviço utiliza os cookies _ga e _ga_<ID> para distinguir visitantes e sessões, com duração até 2 anos. Estes cookies nunca são definidos antes do seu consentimento.'
                : 'Only with your consent, we use Google Analytics 4 (provided by Google) to gather aggregated statistics on page visits and site interactions. It uses the _ga and _ga_<ID> cookies to distinguish visitors and sessions, stored for up to 2 years. These cookies are never set without your consent.'}
            </p>
          </div>

          {/* 4. How to change your choice */}
          <div>
            <h2
              className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isPt ? 'Como alterar a sua escolha' : 'How to change your choice'}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              {isPt ? (
                <>
                  Pode alterar ou retirar o seu consentimento a qualquer momento clicando em{' '}
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="font-semibold text-[#3FA796] underline underline-offset-4 decoration-[#3FA796]/50 hover:text-[#053B5A] hover:decoration-[#053B5A] transition-colors cursor-pointer"
                  >
                    Definições de Cookies
                  </button>{' '}
                  aqui ou no rodapé de qualquer página. Se desativar os cookies de análise, o acompanhamento é interrompido e os cookies que começam por _ga são eliminados.
                </>
              ) : (
                <>
                  You can change or withdraw your consent at any time by clicking{' '}
                  <button
                    type="button"
                    onClick={onOpenCookieSettings}
                    className="font-semibold text-[#3FA796] underline underline-offset-4 decoration-[#3FA796]/50 hover:text-[#053B5A] hover:decoration-[#053B5A] transition-colors cursor-pointer"
                  >
                    Cookie Settings
                  </button>{' '}
                  here or in the footer of any page. If you turn analytics cookies off, tracking stops and cookies starting with _ga are deleted.
                </>
              )}
            </p>
          </div>

          {/* 5. Contact */}
          <div className="pt-4 border-t border-slate-100">
            <h2
              className="text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {isPt ? 'Contacto' : 'Contact'}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
              {isPt
                ? 'Se tiver alguma questão sobre esta Política de Cookies, contacte-nos através do email '
                : 'If you have any questions about this Cookie Policy, please contact us at '}
              <a
                href="mailto:geral@catolicaconsultinglinked.pt"
                className="font-semibold text-[#053B5A] underline underline-offset-4 decoration-[#3FA796]/60 hover:text-[#3FA796] transition-colors"
              >
                geral@catolicaconsultinglinked.pt
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
