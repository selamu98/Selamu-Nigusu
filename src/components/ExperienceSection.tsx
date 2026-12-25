import { useState, useMemo } from 'react';
import { EXPERIENCES, type ExperienceTrack } from '../data/cv';

const FILTER_TABS: { id: ExperienceTrack; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'partnerships', label: 'Partnerships & BD' },
  { id: 'leadership', label: 'Executive & Grants' },
  { id: 'field', label: 'Field & Community' },
];

export function ExperienceSection() {
  const [activeTrack, setActiveTrack] = useState<ExperienceTrack>('all');

  const filteredRoles = useMemo(() => {
    if (activeTrack === 'all') return EXPERIENCES;
    return EXPERIENCES.filter((role) => role.track.includes(activeTrack));
  }, [activeTrack]);

  return (
    <section id="experience" className="bg-paper border-b border-rule scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-16 lg:py-24">
        {/* Header + functional filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-rule pb-8">
          <div>
            <p className="font-mono text-xs tracking-wider text-brass mb-3">
              02. Career Trajectory
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Professional Experience
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Nine consecutive mandates across national NGOs, advisory consultancies, and international humanitarian programmes (2011 – Present).
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter career roles by focus area"
            className="flex flex-wrap items-center gap-1 bg-surface p-1 border border-rule rounded-sm shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer rounded-sm ${
                    isActive
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-paper'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Career result count */}
        <div className="flex items-center justify-between py-4 text-xs text-ink-subtle font-mono border-b border-rule/70">
          <span className="tabular-nums">
            Showing {filteredRoles.length} of {EXPERIENCES.length} roles
          </span>
          <span>Reverse chronological order</span>
        </div>

        {/* Editorial horizontal rows */}
        <div className="divide-y divide-rule">
          {filteredRoles.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 py-9 lg:py-10 items-start"
            >
              {/* Left index, dates & location */}
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-brass tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-xs font-medium text-ink tabular-nums">
                    {item.period}
                  </span>
                </div>
                <p className="pl-7 text-xs text-ink-subtle">
                  {item.location}
                </p>
                <p className="pl-7 mt-2 text-xs text-ink-muted leading-relaxed">
                  {item.sectors.join(' · ')}
                </p>
              </div>

              {/* Right role details */}
              <div className="lg:col-span-8">
                <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-ink">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {item.organization}
                  {item.orgAcronym && (
                    <span className="text-ink-subtle"> ({item.orgAcronym})</span>
                  )}
                </p>

                {item.highlights.length > 0 && (
                  <ul className="mt-5 space-y-2.5 max-w-2xl text-[15px] leading-[1.65] text-ink-muted">
                    {item.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-px w-3 shrink-0 bg-brass/70"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.summary && (
                  <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-ink-muted">
                    {item.summary}
                  </p>
                )}

                <p className="mt-5 text-xs text-ink-subtle">
                  <span className="font-medium text-ink-muted">Donor / Partner Context: </span>
                  {item.donors.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
