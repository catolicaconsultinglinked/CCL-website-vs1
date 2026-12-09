import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react';

export type HeroSlide = {
  id: string;
  label: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix?: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
};

/**
 * 4-slide hero carousel configuration.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'strategic-plan',
    label: 'STRATEGIC PLAN',
    headlinePrefix: 'Where do you want to take your business',
    headlineHighlight: 'next?',
    description:
      'Turn your ambitions into a clear strategy, with priorities and actionable goals.',
    ctaLabel: 'Explore Strategic Planning',
    ctaHref: '/services/strategic-plan',
  },
  {
    id: 'market-research',
    label: 'MARKET RESEARCH',
    headlinePrefix: 'How well do you',
    headlineHighlight: 'know your market?',
    description:
      'Understand your customers, identify opportunities and make better-informed decisions.',
    ctaLabel: 'Explore Market Research',
    ctaHref: '/services/market-research',
  },
  {
    id: 'process-mapping-optimisation',
    label: 'PROCESS MAPPING & OPTIMISATION',
    headlinePrefix: "What's",
    headlineHighlight: 'slowing your business',
    headlineSuffix: 'down?',
    description:
      'Identify bottlenecks, streamline operations and improve efficiency.',
    ctaLabel: 'Explore Process Optimisation',
    ctaHref: '/services/process-optimisation',
  },
  {
    id: 'business-financial-plan',
    label: 'BUSINESS & FINANCIAL PLAN',
    headlinePrefix: 'Is your growth backed by a',
    headlineHighlight: 'solid financial plan?',
    description:
      'Build a financial roadmap to support your decisions and future growth.',
    ctaLabel: 'Explore Business & Financial Planning',
    ctaHref: '/services/business-financial-plan',
  },
];

const TOTAL_SLIDES = HERO_SLIDES.length;

/**
 * 5-item track: [Slide 1, Slide 2, Slide 3, Slide 4, Slide 1 (clone)]
 * Any continuous position `pos` wrapped into [0, 4) via `((pos % 4) + 4) % 4`
 * seamlessly loops in both forward (3 -> 4 === 0) and backward (0 === 4 -> 3) directions.
 */
const LOOP_SLIDES: HeroSlide[] = [...HERO_SLIDES, HERO_SLIDES[0]];

// Smooth 0.55-second horizontal glide between slides + 3.5-second (3–4s) pause on each slide
const SLIDE_TRANSITION_MS = 550;
const SLIDE_DWELL_MS = 3500;

function wrapSlidePosition(pos: number): number {
  return ((pos % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function HomeHeroCarousel({
  onExploreStrategicPlan,
  onExploreMarketResearch,
  onExploreProcessOptimisation,
  onExploreBusinessFinancialPlan,
}: {
  onExploreStrategicPlan?: (e: MouseEvent<HTMLAnchorElement>) => void;
  onExploreMarketResearch?: (e: MouseEvent<HTMLAnchorElement>) => void;
  onExploreProcessOptimisation?: (e: MouseEvent<HTMLAnchorElement>) => void;
  onExploreBusinessFinancialPlan?: (e: MouseEvent<HTMLAnchorElement>) => void;
} = {}) {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const currentPosRef = useRef<number>(0);
  const animFromRef = useRef<number>(0);
  const animToRef = useRef<number>(0);
  const animStartTimeRef = useRef<number | null>(null);
  const dwellStartTimeRef = useRef<number>(0);

  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const isSwipingHorizontalRef = useRef<boolean | null>(null);
  const dragOffsetPxRef = useRef<number>(0);

  const applyTrackTransform = (rawPos: number, dragPx = 0) => {
    if (!trackRef.current) return;
    const wrapped = wrapSlidePosition(rawPos);
    if (dragPx !== 0) {
      trackRef.current.style.transform = `translate3d(calc(-${wrapped * 100}% + ${dragPx}px), 0, 0)`;
    } else {
      trackRef.current.style.transform = `translate3d(-${wrapped * 100}%, 0, 0)`;
    }
  };

  const startGlideTo = (targetPos: number) => {
    dragOffsetPxRef.current = 0;
    animFromRef.current = currentPosRef.current;
    animToRef.current = targetPos;
    animStartTimeRef.current = performance.now();
    const logicalIdx =
      ((Math.round(targetPos) % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
    setActiveSlideIndex(logicalIdx);
  };

  useEffect(() => {
    dwellStartTimeRef.current = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (touchStartXRef.current !== null && isSwipingHorizontalRef.current) {
        applyTrackTransform(currentPosRef.current, dragOffsetPxRef.current);
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      if (animStartTimeRef.current !== null) {
        const elapsed = Math.max(0, now - animStartTimeRef.current);
        const progress = Math.min(elapsed / SLIDE_TRANSITION_MS, 1);
        const eased = easeInOutSine(progress);
        currentPosRef.current =
          animFromRef.current +
          (animToRef.current - animFromRef.current) * eased;
        applyTrackTransform(currentPosRef.current, 0);

        if (progress >= 1) {
          currentPosRef.current = animToRef.current;
          animStartTimeRef.current = null;
          dwellStartTimeRef.current = now;
        }
      } else {
        if (now - dwellStartTimeRef.current >= SLIDE_DWELL_MS) {
          const nextTarget = Math.round(currentPosRef.current) + 1;
          animFromRef.current = currentPosRef.current;
          animToRef.current = nextTarget;
          animStartTimeRef.current = now;
          const logicalIdx =
            ((nextTarget % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
          setActiveSlideIndex(logicalIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNext = () => {
    const baseTarget =
      animStartTimeRef.current !== null
        ? animToRef.current
        : Math.round(currentPosRef.current);
    startGlideTo(baseTarget + 1);
  };

  const handlePrev = () => {
    const baseTarget =
      animStartTimeRef.current !== null
        ? animToRef.current
        : Math.round(currentPosRef.current);
    startGlideTo(baseTarget - 1);
  };

  const handleSelectSlide = (logicalIndex: number) => {
    if (logicalIndex < 0 || logicalIndex >= TOTAL_SLIDES) return;
    const currentRounded = Math.round(currentPosRef.current);
    const currentLogical =
      ((currentRounded % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
    let delta = logicalIndex - currentLogical;
    if (delta > TOTAL_SLIDES / 2) delta -= TOTAL_SLIDES;
    if (delta < -TOTAL_SLIDES / 2) delta += TOTAL_SLIDES;
    startGlideTo(currentRounded + delta);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    isSwipingHorizontalRef.current = null;
    dragOffsetPxRef.current = 0;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) {
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    if (isSwipingHorizontalRef.current === null) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        isSwipingHorizontalRef.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isSwipingHorizontalRef.current) {
      dragOffsetPxRef.current = deltaX;
      applyTrackTransform(currentPosRef.current, deltaX);
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    const wasHorizontal = isSwipingHorizontalRef.current !== false;

    touchStartXRef.current = null;
    touchStartYRef.current = null;
    isSwipingHorizontalRef.current = null;
    dragOffsetPxRef.current = 0;

    if (wasHorizontal && Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    } else {
      dwellStartTimeRef.current = performance.now();
      applyTrackTransform(currentPosRef.current, 0);
    }
  };

  const getCtaClickHandler = (slideId: string) => {
    switch (slideId) {
      case 'business-financial-plan':
        return onExploreBusinessFinancialPlan;
      case 'process-mapping-optimisation':
        return onExploreProcessOptimisation;
      case 'market-research':
        return onExploreMarketResearch;
      default:
        return onExploreStrategicPlan;
    }
  };

  return (
    <section
      aria-label="Featured Consulting Solutions"
      className="w-full px-4 sm:px-6 pt-3 pb-7 sm:pt-4 sm:pb-10"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-[1150px] mx-auto"
      >
        {/* Horizontal sliding viewport where each slide has its own distinct box outline */}
        <div className="overflow-hidden -mx-2.5 sm:-mx-3.5 py-1">
          <div
            ref={trackRef}
            className="flex w-full will-change-transform"
            style={{
              transform: 'translate3d(0%, 0, 0)',
            }}
          >
            {LOOP_SLIDES.map((slide, idx) => {
              const isClone = idx === TOTAL_SLIDES;
              const isCurrentSlide =
                idx === activeSlideIndex ||
                (isClone && activeSlideIndex === 0);
              return (
                <div
                  key={`${slide.id}-${idx}`}
                  aria-hidden={isClone ? true : !isCurrentSlide}
                  className="w-full shrink-0 px-2.5 sm:px-3.5"
                >
                  <article className="relative w-full min-h-[400px] sm:min-h-[450px] rounded-[12px] bg-[#053B5A] bg-[radial-gradient(75%_80%_at_85%_15%,rgba(63,167,150,0.18),transparent_70%)] text-white border-2 border-[#2DD4BF]/45 ring-1 ring-[#053B5A]/20 shadow-[0_18px_48px_-14px_rgba(5,59,90,0.24)] overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:px-14 lg:py-11">
                    {/* Subtle consulting geometric accents inside each independent slide box */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      <div className="absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-white/[0.06]" />
                      <div className="absolute top-12 right-12 w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-[#2DD4BF]/[0.08]" />
                      <div className="absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[#3FA796]/[0.08] blur-2xl" />
                    </div>

                    <div className="relative z-10 my-auto max-w-2xl py-2 sm:py-4 pb-12 sm:pb-14">
                      <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
                        {slide.label}
                      </p>

                      <h2
                        className="mt-3 sm:mt-3.5 text-2xl sm:text-3xl lg:text-[38px] leading-[1.18] font-extrabold tracking-tight text-white text-balance"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {slide.headlinePrefix}{' '}
                        <span className="text-[#2DD4BF]">
                          {slide.headlineHighlight}
                        </span>
                        {slide.headlineSuffix ? ` ${slide.headlineSuffix}` : ''}
                      </h2>

                      <p className="mt-3.5 sm:mt-4 text-sm sm:text-base lg:text-[17px] text-white/85 leading-relaxed max-w-xl font-normal">
                        {slide.description}
                      </p>

                      <div className="mt-6 sm:mt-7">
                        {slide.ctaHref ? (
                          <a
                            href={slide.ctaHref}
                            onClick={getCtaClickHandler(slide.id)}
                            tabIndex={isClone || !isCurrentSlide ? -1 : 0}
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 sm:px-6 py-2.5 rounded-full bg-transparent border border-white/75 text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-white/10 hover:border-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#053B5A]"
                          >
                            <span>{slide.ctaLabel}</span>
                            <svg
                              className="w-3.5 h-3.5 shrink-0 text-[#2DD4BF]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          </a>
                        ) : (
                          <button
                            type="button"
                            tabIndex={isClone || !isCurrentSlide ? -1 : 0}
                            className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 sm:px-6 py-2.5 rounded-full bg-transparent border border-white/75 text-white text-xs sm:text-sm font-semibold tracking-wide hover:bg-white/10 hover:border-white transition-colors cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#053B5A]"
                          >
                            <span>{slide.ctaLabel}</span>
                            <svg
                              className="w-3.5 h-3.5 shrink-0 text-[#2DD4BF]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls: Synchronized Slide Indicators & Navigation Arrows */}
        <div className="absolute bottom-1 inset-x-0 z-20 px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 lg:pb-9 pointer-events-none">
          <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4 pointer-events-auto">
            {/* 4-Slide Indicators + "01 / 04" Counter */}
            <div className="flex items-center gap-3.5">
              <span
                aria-live="polite"
                className="text-xs font-semibold tracking-[0.18em] text-white/80 tabular-nums select-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                {String(TOTAL_SLIDES).padStart(2, '0')}
              </span>

              <div
                role="tablist"
                aria-label="Carousel slides"
                className="flex items-center gap-2"
              >
                {Array.from({ length: TOTAL_SLIDES }).map((_, index) => {
                  const isActive = index === activeSlideIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${index + 1} of ${TOTAL_SLIDES}`}
                      onClick={() => handleSelectSlide(index)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-7 bg-[#2DD4BF]'
                          : 'w-2 bg-white/40 hover:bg-white/65'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Previous / Next Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/25 bg-white/5 text-white/85 hover:bg-white/15 hover:border-white/50 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/25 bg-white/5 text-white/85 hover:bg-white/15 hover:border-white/50 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
