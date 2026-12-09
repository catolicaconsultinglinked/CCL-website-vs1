import type { MouseEvent } from 'react';

type IllustrativeMilestone = {
  number: string;
  badge: string;
  title: string;
  whatWeDo: string;
  potentialDeliverable: string;
};

const ILLUSTRATIVE_MILESTONES: IllustrativeMilestone[] = [
  {
    number: '01',
    badge: 'Possible Milestone 1',
    title: 'Business Assessment',
    whatWeDo:
      "Analyse the company's business model, market positioning, operational structure and financial objectives.",
    potentialDeliverable:
      'A business assessment identifying key opportunities, challenges and financial planning priorities.',
  },
  {
    number: '02',
    badge: 'Possible Milestone 2',
    title: 'Financial Planning & Projections',
    whatWeDo:
      'Develop financial forecasts, estimate revenues and costs, assess funding requirements and evaluate financial viability.',
    potentialDeliverable:
      'A financial model including projected income statements, cash flows, investment requirements and relevant financial indicators.',
  },
  {
    number: '03',
    badge: 'Possible Milestone 3',
    title: 'Business & Financial Roadmap',
    whatWeDo:
      'Consolidate business and financial analyses, define implementation priorities and establish financial targets and monitoring indicators.',
    potentialDeliverable:
      'A comprehensive business and financial plan outlining financial projections, funding needs, implementation milestones and recommended KPIs.',
  },
];

export function BusinessFinancialPlanPage({
  onNavigateContact,
}: {
  onNavigateContact: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <main
      id="business-financial-plan-service"
      className="flex-1 bg-[#F2F6F8] text-[#053B5A]"
    >
      {/* Header Section matching Strategic Plan CCL navy banner */}
      <header className="bg-[#053B5A] text-white text-center px-6 py-6 sm:py-8">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#2DD4BF]">
            Business &amp; Financial Plan
          </p>
          <h1
            className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white text-balance"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Illustrative Project Milestones
          </h1>
        </div>
      </header>

      {/* Connected Visual Timeline of 3 Possible Project Milestones */}
      <section
        aria-label="Illustrative Project Milestones"
        className="max-w-4xl mx-auto px-5 sm:px-6 py-7 sm:py-16"
      >
        <div className="relative">
          {/* Vertical Timeline Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 sm:left-6 top-6 bottom-6 w-px bg-[#053B5A]/15"
          />

          <ol className="relative space-y-5 sm:space-y-6">
            {ILLUSTRATIVE_MILESTONES.map((milestone) => (
              <li
                key={milestone.number}
                className="relative flex items-start gap-4 sm:gap-6"
              >
                {/* Numbered Circle Marker matching CCL Navy & Teal */}
                <div
                  aria-hidden="true"
                  className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#053B5A] text-white ring-4 ring-[#F2F6F8] shadow-[0_4px_14px_-2px_rgba(5,59,90,0.22)] flex items-center justify-center shrink-0 mt-1 select-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  <span className="text-xs sm:text-sm font-extrabold tracking-wider text-[#2DD4BF] tabular-nums">
                    {milestone.number}
                  </span>
                </div>

                {/* Milestone Card matching Strategic Plan white cards */}
                <article className="flex-1 rounded-xl bg-white p-5 sm:p-7 shadow-[0_4px_20px_-4px_rgba(5,59,90,0.08)] transition-shadow duration-200 hover:shadow-[0_12px_28px_-6px_rgba(5,59,90,0.14)]">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                      {milestone.badge}
                    </p>
                    <h2
                      className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[#053B5A]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {milestone.title}
                    </h2>
                  </div>

                  <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
                    {/* Activities: What we do */}
                    <div className="rounded-lg border border-slate-200/80 bg-white p-4 sm:p-5 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        What we do
                      </span>
                      <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {milestone.whatWeDo}
                      </p>
                    </div>

                    {/* Potential deliverable */}
                    <div className="rounded-lg bg-[#F2F6F8] p-4 sm:p-5 flex flex-col">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D9488]">
                        Potential deliverable
                      </span>
                      <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#053B5A] leading-relaxed">
                        {milestone.potentialDeliverable}
                      </p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* Request a Proposal CTA Button matching Strategic Plan page */}
        <div className="mt-8 sm:mt-12 flex justify-center">
          <a
            href="#contact"
            onClick={onNavigateContact}
            className="inline-flex items-center justify-center min-h-[48px] px-9 py-3 rounded-full bg-[#053B5A] text-white text-sm sm:text-base font-semibold tracking-wide hover:bg-[#0D9488] active:scale-[0.98] transition-all shadow-[0_8px_24px_-6px_rgba(5,59,90,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#053B5A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2F6F8]"
          >
            Request a Proposal
          </a>
        </div>
      </section>
    </main>
  );
}
