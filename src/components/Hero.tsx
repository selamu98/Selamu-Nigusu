import { ArrowDownRight, FileText } from 'lucide-react';
import { KEY_FIGURES, PROFILE } from '../data/cv';

interface HeroProps {
  onOpenCvModal: () => void;
}

export function Hero({ onOpenCvModal }: HeroProps) {
  return (
    <section id="top" className="bg-paper border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
        {/* Two-column equal-height split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-brass mb-5">
                {PROFILE.location}
                <span className="mx-2 text-rule-strong" aria-hidden="true">·</span>
                <span>{PROFILE.mobility}</span>
              </p>

              <h1 className="font-serif text-[clamp(2.25rem,4.1vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-ink text-balance">
                Grants management, programme development &amp; institutional partnerships.
              </h1>

              <p className="mt-6 max-w-2xl text-[15px] sm:text-base leading-[1.7] text-ink-muted">
                Selamu Nigusu Wondimu is a humanitarian and development leader bridging technical teams, finance, and field operations across Ethiopia. Over 13 years of delivery spanning EU/ECHO, Sida, Norad, FCDO, and UN donor frameworks in complex, displacement-affected contexts.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#experience"
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-[#1c3554] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-sm"
              >
                <span>View Career Record</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink hover:text-brass transition-colors duration-150 border-b border-ink/30 hover:border-brass pb-0.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Inspect Original CV</span>
              </button>
            </div>
          </div>

          {/* Right column: Architectural institutional dossier panel */}
          <div className="lg:col-span-5 flex">
            <div className="relative flex w-full flex-col justify-between overflow-hidden bg-ink p-8 text-white rounded-sm">
              {/* Restrained cartographic meridian & partnership network graphic */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 260"
                className="pointer-events-none absolute -right-10 -top-6 h-64 w-96 opacity-[0.14]"
                fill="none"
              >
                <circle cx="240" cy="130" r="108" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="240" cy="130" r="74" stroke="#FFFFFF" strokeWidth="0.75" />
                <circle cx="240" cy="130" r="40" stroke="#B9893C" strokeWidth="1" />
                <line x1="90" y1="130" x2="390" y2="130" stroke="#FFFFFF" strokeWidth="0.75" />
                <line x1="240" y1="8" x2="240" y2="252" stroke="#FFFFFF" strokeWidth="0.75" />
                <line x1="150" y1="45" x2="240" y2="130" stroke="#B9893C" strokeWidth="0.9" />
                <line x1="322" y1="78" x2="240" y2="130" stroke="#FFFFFF" strokeWidth="0.75" />
                <line x1="184" y1="196" x2="240" y2="130" stroke="#FFFFFF" strokeWidth="0.75" />
                <line x1="305" y1="188" x2="240" y2="130" stroke="#B9893C" strokeWidth="0.9" />
                <circle cx="240" cy="130" r="4" fill="#B9893C" />
                <circle cx="150" cy="45" r="2.5" fill="#FFFFFF" />
                <circle cx="322" cy="78" r="2.5" fill="#FFFFFF" />
                <circle cx="184" cy="196" r="2.5" fill="#FFFFFF" />
                <circle cx="305" cy="188" r="2.5" fill="#B9893C" />
              </svg>

              <div className="relative z-10 flex items-start justify-between border-b border-white/15 pb-6">
                <div>
                  <p className="font-mono text-xs tracking-wider text-white/70">
                    Executive Dossier
                  </p>
                  <p className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-white">
                    {PROFILE.fullName}
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#B9893C]/60 font-serif text-sm font-medium tracking-wider text-[#E2C289]">
                  {PROFILE.monogram}
                </div>
              </div>

              <dl className="relative z-10 mt-6 divide-y divide-white/10 text-sm">
                <div className="py-3.5 flex flex-col gap-1">
                  <dt className="font-mono text-xs text-white/60">Current Mandates</dt>
                  <dd className="text-white/95 font-medium">
                    Senior Partnership Leader, Eagle Consulting Service Plc
                  </dd>
                  <dd className="text-white/80 text-xs">
                    Partnership &amp; Grants Manager, PICDO
                  </dd>
                </div>

                <div className="py-3.5 flex flex-col gap-1">
                  <dt className="font-mono text-xs text-white/60">Institutional Donors</dt>
                  <dd className="text-white/90">
                    EU/ECHO · Sida · Norad · FCDO · UNHCR · IOM · UNICEF · WFP · OCHA/EHF · UN Women
                  </dd>
                </div>

                <div className="py-3.5 flex flex-col gap-1">
                  <dt className="font-mono text-xs text-white/60">Operational Sectors</dt>
                  <dd className="text-white/90">
                    Education · Protection · ES/NFI · Livelihoods &amp; Food Security · WASH
                  </dd>
                </div>

                <div className="pt-3.5 flex items-center justify-between gap-4">
                  <div>
                    <dt className="font-mono text-xs text-white/60">Working Languages</dt>
                    <dd className="mt-1 text-white/90">English · Amharic · Afaan Oromo</dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Key Figures Strip below hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-rule pt-8 gap-y-8 gap-x-6 lg:gap-x-10">
          {KEY_FIGURES.map((item) => (
            <div key={item.label} className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink tabular-nums">
                {item.value}
              </span>
              <span className="mt-2 text-xs sm:text-[13px] leading-snug text-ink-muted max-w-[22ch]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
