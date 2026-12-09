import { useState, type MouseEvent } from 'react';
import type { PastEvent } from './PastEventsSection';

type EventDetailPageProps = {
  event: PastEvent;
  onBackToHomeEvents: (e: MouseEvent<HTMLAnchorElement>) => void;
};

export function EventDetailPage({
  event,
  onBackToHomeEvents,
}: EventDetailPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const paragraphs = event.description
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <main
      id="event-detail"
      className="flex-1 w-full bg-[#F2F6F8] text-[#053B5A] overflow-x-clip"
    >
      <article className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-8 sm:py-14">
        {/* Cover image: full width of single-column container, rounded corners, preserved proportions */}
        <div className="w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200 shadow-[0_14px_38px_-12px_rgba(5,59,90,0.18)]">
          {event.image && !imgFailed ? (
            <img
              src={event.image}
              alt={event.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center select-none"
            />
          ) : (
            <div
              role="img"
              aria-label={event.title}
              className="w-full h-full bg-slate-200"
            />
          )}
        </div>

        {/* Title & subtitle directly below the image */}
        <header className="mt-6 sm:mt-8">
          <h1
            className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#053B5A] leading-tight text-balance break-words"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {event.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base font-semibold text-[#0D9488] leading-snug break-words">
            {event.text}
          </p>
        </header>

        {/* Event explanation paragraphs */}
        <div className="mt-6 sm:mt-7 max-w-prose space-y-4 sm:space-y-5">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base sm:text-[17px] leading-relaxed font-normal text-[#053B5A]/90 break-words"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Bottom Back to Home button returning to the Past Events section on Home */}
        <div className="mt-9 sm:mt-11 pt-6 border-t border-[#053B5A]/10">
          <a
            href="#past-events"
            onClick={onBackToHomeEvents}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#053B5A] text-white text-sm font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </a>
        </div>
      </article>
    </main>
  );
}
