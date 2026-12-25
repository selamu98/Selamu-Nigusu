import { CV_PDF_URL, PROFILE } from '../data/cv';

export function Footer() {
  return (
    <footer className="bg-[#0C1A2B] text-white/75 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div>
          <p className="font-serif text-sm text-white">{PROFILE.fullName}</p>
          <p className="mt-1 text-white/55">
            {PROFILE.location}
            <span className="mx-2" aria-hidden="true">·</span>
            Grants Management &amp; Partnership Leadership
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a href="#profile" className="hover:text-white transition-colors whitespace-nowrap">
            Profile
          </a>
          <a href="#experience" className="hover:text-white transition-colors whitespace-nowrap">
            Experience
          </a>
          <a href="#expertise" className="hover:text-white transition-colors whitespace-nowrap">
            Expertise
          </a>
          <a href="#credentials" className="hover:text-white transition-colors whitespace-nowrap">
            Credentials
          </a>
          <a
            href={CV_PDF_URL}
            download="Selamu_Nigusu_Wondimu_CV.pdf"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
