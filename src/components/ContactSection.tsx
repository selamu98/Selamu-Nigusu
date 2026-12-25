import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
} from 'lucide-react';
import { CV_PDF_URL, PROFILE } from '../data/cv';

interface ContactSectionProps {
  onOpenCvModal: () => void;
}

export function ContactSection({ onOpenCvModal }: ContactSectionProps) {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [subject, setSubject] = useState('Partnership / Grants Leadership Inquiry');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => {
        setCopiedValue((current) => (current === value ? null : current));
      }, 2200);
    } catch {
      setCopiedValue(null);
    }
  };

  const buildMailtoHref = () => {
    const lines = [
      senderName ? `From: ${senderName}` : null,
      senderOrg ? `Organization: ${senderOrg}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);

    const params = new URLSearchParams({
      subject: subject.trim() || 'Portfolio Inquiry',
      body: lines.join('\n'),
    });

    return `mailto:${PROFILE.emails[0]}?${params.toString().replace(/\+/g, '%20')}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormNotice('Please enter your name and a brief message before sending.');
      return;
    }

    const href = buildMailtoHref();
    window.location.href = href;
    setFormNotice(
      'Your default email client should open with this draft ready to send. You can also copy the message below.'
    );
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${PROFILE.emails[0]}`,
      `Subject: ${subject.trim() || 'Portfolio Inquiry'}`,
      senderName ? `From: ${senderName}${senderOrg ? ` (${senderOrg})` : ''}` : '',
      '',
      message.trim() || 'Hello Selamu,',
    ]
      .filter(Boolean)
      .join('\n');

    await handleCopy(draft);
    setFormNotice('Formatted email draft copied to clipboard.');
  };

  return (
    <section id="contact" className="bg-ink text-white scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Directory */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-[#E2C289] mb-3">
              05. Direct Correspondence
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-white text-balance">
              Get in touch regarding grants, partnerships, or advisory mandates.
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-white/75">
              Based in {PROFILE.location}. {PROFILE.mobility}.
            </p>

            <dl className="mt-10 divide-y divide-white/15 border-y border-white/15 text-sm">
              {/* Emails */}
              <div className="py-5">
                <dt className="font-mono text-xs text-white/60 mb-2.5">Email</dt>
                <dd className="space-y-2.5">
                  {PROFILE.emails.map((email) => (
                    <div
                      key={email}
                      className="flex items-center justify-between gap-4"
                    >
                      <a
                        href={`mailto:${email}`}
                        className="font-medium text-white hover:text-[#E2C289] transition-colors break-all"
                      >
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(email)}
                        aria-label={`Copy ${email}`}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 px-2.5 text-xs text-white/75 hover:text-white border border-white/20 hover:border-white/40 transition-colors cursor-pointer rounded-sm"
                      >
                        {copiedValue === email ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E2C289]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </dd>
              </div>

              {/* Phones */}
              <div className="py-5">
                <dt className="font-mono text-xs text-white/60 mb-2.5">Telephone</dt>
                <dd className="space-y-2.5">
                  {PROFILE.phones.map((phone) => (
                    <div
                      key={phone}
                      className="flex items-center justify-between gap-4"
                    >
                      <a
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="font-mono text-sm text-white hover:text-[#E2C289] transition-colors tabular-nums"
                      >
                        {phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(phone)}
                        aria-label={`Copy ${phone}`}
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 px-2.5 text-xs text-white/75 hover:text-white border border-white/20 hover:border-white/40 transition-colors cursor-pointer rounded-sm"
                      >
                        {copiedValue === phone ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E2C289]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </dd>
              </div>

              {/* LinkedIn */}
              <div className="py-5">
                <dt className="font-mono text-xs text-white/60 mb-2">LinkedIn</dt>
                <dd>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#E2C289] transition-colors break-all"
                  >
                    <span>{PROFILE.linkedinDisplay}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CV_PDF_URL}
                download="Selamu_Nigusu_Wondimu_CV.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-[#E9EEF4] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/30 px-5 py-2.5 text-sm font-medium text-white hover:border-white hover:bg-white/5 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Preview PDF</span>
              </button>
            </div>
          </div>

          {/* Right: Direct Email Draft Composer */}
          <div className="lg:col-span-7 bg-[#172F4B] border border-white/15 p-7 sm:p-9 rounded-sm">
            <h3 className="font-serif text-2xl font-medium text-white">
              Prepare an Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-white/70">
              Compose a structured note to launch directly in your email client or copy for your own correspondence.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-mono text-xs text-white/75 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-[44px] bg-ink/80 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E2C289] rounded-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-org"
                    className="block font-mono text-xs text-white/75 mb-2"
                  >
                    Organization
                  </label>
                  <input
                    id="inquiry-org"
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder="NGO, UN agency, donor, or firm"
                    className="w-full min-h-[44px] bg-ink/80 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E2C289] rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-subject"
                  className="block font-mono text-xs text-white/75 mb-2"
                >
                  Subject
                </label>
                <input
                  id="inquiry-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[44px] bg-ink/80 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E2C289] rounded-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block font-mono text-xs text-white/75 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity, partnership scope, or role..."
                  className="w-full bg-ink/80 border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#E2C289] rounded-sm resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#E2C289] px-5 py-2.5 text-sm font-semibold text-ink hover:bg-[#ecd3a5] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-4 py-2.5 text-sm font-medium text-white hover:border-white/50 hover:bg-white/5 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Draft</span>
                </button>
              </div>

              {formNotice && (
                <p
                  role="status"
                  className="text-xs leading-relaxed text-[#E2C289] pt-1"
                >
                  {formNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
