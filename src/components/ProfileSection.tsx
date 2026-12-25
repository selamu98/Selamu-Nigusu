import { PROFILE } from '../data/cv';

export function ProfileSection() {
  return (
    <section id="profile" className="bg-surface border-b border-rule scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main narrative (70%) */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs tracking-wider text-brass mb-3">
              01. Executive Profile
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink text-balance">
              Bridging institutional compliance, multi-donor strategy, and field delivery.
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-[1.8] text-ink-muted first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-ink">
              {PROFILE.executiveProfile}
            </p>

            {/* Editorial pull quote with subtle top/bottom hairline rules */}
            <blockquote className="mt-10 max-w-2xl border-y border-rule py-7">
              <p className="font-serif italic text-xl sm:text-2xl leading-[1.45] text-ink">
                “Aligning internal financial, procurement, and Project Cycle Management systems with institutional donor rules while mentoring field teams under tight emergency timelines.”
              </p>
              <footer className="mt-4 text-xs font-medium text-ink-subtle">
                Core leadership mandate · Humanitarian &amp; development programmes across Ethiopia
              </footer>
            </blockquote>
          </div>

          {/* Right quick-reference ledger (30%) */}
          <aside className="lg:col-span-4 border-t border-rule lg:border-t-0 lg:border-l lg:pl-10 pt-8 lg:pt-0">
            <h3 className="font-mono text-xs tracking-wider text-ink-subtle mb-6">
              Profile Specifications
            </h3>

            <dl className="divide-y divide-rule text-sm">
              <div className="pb-4">
                <dt className="text-xs font-medium text-ink-subtle">Base Location</dt>
                <dd className="mt-1 font-medium text-ink">{PROFILE.location}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-ink-subtle">Field Mobility</dt>
                <dd className="mt-1 text-ink-muted">{PROFILE.mobility}</dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-ink-subtle">Languages</dt>
                <dd className="mt-2 space-y-1.5">
                  {PROFILE.languages.map((item) => (
                    <div key={item.language} className="flex items-baseline justify-between gap-4">
                      <span className="font-medium text-ink">{item.language}</span>
                      <span className="font-mono text-xs text-ink-subtle">{item.proficiency}</span>
                    </div>
                  ))}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium text-ink-subtle">Software &amp; Systems</dt>
                <dd className="mt-2 space-y-1 text-ink-muted">
                  {PROFILE.software.map((tool) => (
                    <div key={tool}>{tool}</div>
                  ))}
                </dd>
              </div>

              <div className="pt-4">
                <dt className="text-xs font-medium text-ink-subtle">Academic Standing</dt>
                <dd className="mt-1 font-medium text-ink">MSc, Project Planning &amp; Management</dd>
                <dd className="text-xs text-ink-subtle mt-0.5">BA, Sociology &amp; Social Anthropology</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
