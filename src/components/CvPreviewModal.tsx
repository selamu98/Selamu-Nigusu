import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { CV_PDF_URL, PROFILE } from '../data/cv';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ isOpen, onClose }: CvPreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-xs p-4 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-[88vh] w-full max-w-5xl flex-col bg-surface border border-rule shadow-2xl rounded-sm overflow-hidden">
        {/* Modal toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-rule bg-paper px-5 py-3.5">
          <div className="min-w-0">
            <h2
              id="cv-preview-title"
              className="font-serif text-lg font-medium text-ink truncate"
            >
              {PROFILE.fullName} — Curriculum Vitae
            </h2>
            <p className="font-mono text-xs text-ink-subtle truncate">
              Original attached PDF document
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CV_PDF_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 border border-rule bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:bg-paper transition-colors rounded-sm whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>

            <a
              href={CV_PDF_URL}
              download="Selamu_Nigusu_Wondimu_CV.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1c3554] transition-colors rounded-sm whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-[38px] w-[38px] items-center justify-center border border-rule bg-surface text-ink hover:bg-paper transition-colors rounded-sm cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF frame */}
        <div className="relative flex-1 bg-[#E9EDF2]">
          <iframe
            src={`${CV_PDF_URL}#view=FitH`}
            title={`${PROFILE.fullName} Curriculum Vitae PDF`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
