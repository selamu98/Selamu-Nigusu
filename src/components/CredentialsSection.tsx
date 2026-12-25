import { CERTIFICATIONS, EDUCATION } from '../data/cv';

export function CredentialsSection() {
  return (
    <section id="credentials" className="bg-paper border-b border-rule scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-16 lg:py-24">
        <p className="font-mono text-xs tracking-wider text-brass mb-3">
          04. Academic &amp; Professional Standing
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink mb-12">
          Education &amp; ToT Certifications
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Education Column */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs tracking-wider text-ink-subtle border-b border-rule pb-3 mb-6">
              Academic Degrees
            </h3>

            <div className="space-y-8">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="border-b border-rule/80 pb-8 last:border-b-0">
                  <p className="font-mono text-xs text-brass tabular-nums">
                    {edu.date}
                  </p>
                  <h4 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-ink leading-snug">
                    {edu.degree}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs tracking-wider text-ink-subtle border-b border-rule pb-3 mb-6">
              Certifications &amp; Training of Trainers (ToT)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-rule bg-surface">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={cert}
                  className="border-r border-b border-rule p-5 flex items-baseline gap-3.5"
                >
                  <span className="font-mono text-xs text-brass tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-ink leading-snug">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
