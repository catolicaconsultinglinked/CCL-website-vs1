import { useState, type MouseEvent } from 'react';

export type PastEvent = {
  title: string;
  text: string;
  image: string;
  description: string;
};

/**
 * Lista de eventos (os mais recentes ficam no início da lista).
 * Para adicionar, editar ou remover um evento, basta alterar este array:
 * { title, text, image, description }
 */
export const events: PastEvent[] = [
  {
    title: 'JE Day',
    text: 'Junior Enterprises World Day',
    image: `${import.meta.env.BASE_URL}assets/aistudio/JE_DAY_8b2d6ce5.jpeg`,
    description: [
      'On 4 December 2026, CCL was well represented at JE Day, the Junior Enterprises World Day, held at the Ordem dos Contabilistas Certificados in Lisbon.',
      'The afternoon brought together the Portuguese Junior Enterprise movement for a programme that included the "Stepping In" session, the roundtable "The Next Frontier: Where Youth, Innovation and Leadership Meet" and the presentation of the national campaign "Talento em Movimento", followed by networking with other Junior Enterprises.',
      "Moments like this remind us that CCL is part of a much bigger network of students who want to make an impact, and we're proud to celebrate it together.",
    ].join('\n\n'),
  },
  {
    title: 'BCG x CCL',
    text: 'Project Management Workshop',
    image: `${import.meta.env.BASE_URL}assets/aistudio/BCG_7bc49a27.jpeg`,
    description: [
      "On 2 December 2026, more than 25 CCL members visited BCG's Lisbon office for an exclusive Project Management workshop.",
      'BCG professionals shared how projects are managed in practice at one of the world\'s leading strategy consultancies, followed by a Q&A session and networking, where our members had the chance to ask questions and get to know the BCG team.',
      'We thank BCG for welcoming us and for another great initiative together, which brings our members closer to the reality of strategy consulting.',
    ].join('\n\n'),
  },
  {
    title: 'BNP Paribas x CCL',
    text: 'Office Visit + Workshop',
    image: `${import.meta.env.BASE_URL}assets/aistudio/BNP_Paribas_12feacc2.jpeg`,
    description: [
      'On 28 October 2026, a group of CCL members visited the BNP Paribas offices to take part in a Consulting Challenge.',
      'During the session, members worked on a business case together with BNP Paribas professionals, putting their problem-solving and teamwork skills into practice in a corporate setting.',
      'Initiatives like this bring CCL members closer to the business world and to leading companies such as BNP Paribas.',
    ].join('\n\n'),
  },
];

export function getEventSlug(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getEventBySlug(slug: string | null): PastEvent | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return events.find((event) => getEventSlug(event.title) === normalized) ?? null;
}

function EventCardImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-slate-200">
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center select-none transition-[scale,transform] duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          aria-label={alt}
          role="img"
          className="w-full h-full bg-slate-200"
        />
      )}
    </div>
  );
}

type PastEventsSectionProps = {
  onSelectEvent?: (slug: string, e: MouseEvent<HTMLAnchorElement>) => void;
};

export function PastEventsSection({ onSelectEvent }: PastEventsSectionProps) {
  return (
    <section
      id="past-events"
      aria-labelledby="past-events-heading"
      className="w-full py-8 sm:py-14 bg-[#F2F6F8] overflow-x-clip scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="past-events-heading"
          className="text-xl sm:text-2xl font-bold tracking-tight text-[#053B5A] text-center px-6 mb-5 sm:mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Partnerships & Events
        </h2>

        <ul
          aria-label="Partnerships & Events"
          className="no-scrollbar flex flex-nowrap items-stretch justify-start gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-6 px-5 sm:px-6 pb-4 -mb-4"
        >
          {events.map((event) => {
            const slug = getEventSlug(event.title);
            return (
              <li
                key={slug}
                className="snap-start shrink-0 grow-0 w-[78vw] max-w-[312px] sm:w-[300px] lg:w-[304px]"
              >
                <a
                  href={`#/events/${slug}`}
                  onClick={(e) => onSelectEvent?.(slug, e)}
                  aria-label={`Ver detalhes de ${event.title}`}
                  className="group block h-full rounded-2xl bg-white p-2.5 sm:p-3 shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] hover:shadow-[0_12px_28px_-6px_rgba(5,59,90,0.16)] active:scale-[0.985] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
                >
                  <article className="h-full flex flex-col">
                    <EventCardImage src={event.image} alt={event.title} />

                    <div className="px-1.5 pt-3.5 pb-1.5 text-left">
                      <h3
                        className="text-[15px] sm:text-[17px] font-bold leading-snug text-[#053B5A] group-hover:text-[#0D9488] transition-colors break-words"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {event.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-relaxed break-words">
                        {event.text}
                      </p>
                    </div>
                  </article>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
