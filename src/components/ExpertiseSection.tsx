import { useState } from 'react';
import {
  CORE_COMPETENCIES,
  DONOR_GROUPS,
  PROFILE,
  SECTORS,
} from '../data/cv';

type ExpertiseTab = 'competencies' | 'donors' | 'sectors';

const TABS: { id: ExpertiseTab; label: string }[] = [
  { id: 'competencies', label: 'Core Competencies' },
  { id: 'donors', label: 'Donor Compliance' },
  { id: 'sectors', label: 'Operational Sectors' },
];

export function ExpertiseSection() {
  const [activeTab, setActiveTab] = useState<ExpertiseTab>('competencies');

  return (
    <section id="expertise" className="bg-surface border-b border-rule scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-rule pb-8">
          <div>
            <p className="font-mono text-xs tracking-wider text-brass mb-3">
              03. Technical Scope
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink">
              Grants, Donors &amp; Operational Sectors
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Switch expertise view"
            className="flex flex-wrap items-center gap-1 bg-paper p-1 border border-rule rounded-sm shrink-0"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer rounded-sm ${
                    isActive
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink hover:bg-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Panel */}
        <div className="mt-10">
          {activeTab === 'competencies' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
              {CORE_COMPETENCIES.map((comp) => (
                <div
                  key={comp.id}
                  className="border-t border-rule pt-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-brass tabular-nums">
                        {comp.index}.
                      </span>
                      <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
                        {comp.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted max-w-xl">
                      {comp.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-rule/60 pt-4 text-sm text-ink">
                    {comp.deliverables.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-px w-2.5 shrink-0 bg-ink-subtle"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'donors' && (
            <div className="space-y-12">
              {DONOR_GROUPS.map((group) => (
                <div key={group.category}>
                  <div className="mb-6 max-w-2xl">
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-ink">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {group.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule">
                    {group.partners.map((partner) => (
                      <div
                        key={partner.code}
                        className="border-r border-b border-rule p-6 bg-paper/40"
                      >
                        <p className="font-mono text-sm font-medium text-ink">
                          {partner.code}
                        </p>
                        <p className="mt-1 text-sm font-medium text-ink-muted">
                          {partner.name}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-ink-subtle">
                          {partner.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sectors' && (
            <div className="divide-y divide-rule border-b border-rule">
              {SECTORS.map((sector) => (
                <div
                  key={sector.acronym}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 items-baseline"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-brass tabular-nums">
                      {sector.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-ink">
                        {sector.name}
                      </h3>
                      <p className="font-mono text-xs text-ink-subtle mt-0.5">
                        {sector.acronym}
                      </p>
                    </div>
                  </div>
                  <p className="md:col-span-5 text-[15px] leading-[1.65] text-ink-muted">
                    {sector.scope}
                  </p>
                  <p className="md:col-span-3 text-xs text-ink-subtle md:text-right">
                    {sector.context}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Relevant Skills & Software Ledger */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-rule pt-12">
          <div>
            <h3 className="font-mono text-xs tracking-wider text-ink-subtle mb-5">
              Relevant Leadership &amp; Analytical Skills
            </h3>
            <ul className="divide-y divide-rule/80 text-sm text-ink">
              {PROFILE.relevantSkills.map((skill, idx) => (
                <li key={skill} className="py-3 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-ink-subtle tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-wider text-ink-subtle mb-5">
              Software, Trackers &amp; Frameworks
            </h3>
            <ul className="divide-y divide-rule/80 text-sm text-ink">
              {PROFILE.software.map((tool, idx) => (
                <li key={tool} className="py-3 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-ink-subtle tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
