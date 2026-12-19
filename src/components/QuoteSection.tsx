import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageSquare, RotateCcw } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';

const DRAFT_KEY = 'lgc_quote_draft_v1';

interface QuoteDraft {
  fullName: string;
  telephone: string;
  email: string;
  postcode: string;
  service: string;
  details: string;
}

interface QuoteErrors {
  fullName?: string;
  telephone?: string;
  email?: string;
  postcode?: string;
}

interface QuoteSectionProps {
  preselectedService: string;
  referenceNote: string;
  onClearReference: () => void;
}

const EMPTY_DRAFT: QuoteDraft = {
  fullName: '',
  telephone: '',
  email: '',
  postcode: '',
  service: '',
  details: '',
};

export function QuoteSection({
  preselectedService,
  referenceNote,
  onClearReference,
}: QuoteSectionProps) {
  const [draft, setDraft] = useState<QuoteDraft>(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return EMPTY_DRAFT;
      return { ...EMPTY_DRAFT, ...JSON.parse(raw) };
    } catch {
      return EMPTY_DRAFT;
    }
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors
    }
  }, [draft]);

  useEffect(() => {
    if (!preselectedService && !referenceNote) return;
    setDraft((prev) => ({
      ...prev,
      service: preselectedService || prev.service,
      details: referenceNote
        ? prev.details.includes(referenceNote)
          ? prev.details
          : prev.details
          ? `${referenceNote}\n${prev.details}`
          : referenceNote
        : prev.details,
    }));
    setPreparedMessage(null);
  }, [preselectedService, referenceNote]);

  const validate = (data: QuoteDraft): QuoteErrors => {
    const next: QuoteErrors = {};
    if (data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = data.telephone.replace(/\D/g, '');
    if (digits.length < 7) {
      next.telephone = 'Please enter a valid contact telephone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.postcode.trim().length < 3) {
      next.postcode = 'Please enter your property postcode.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(draft);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setPreparedMessage(null);
      return;
    }

    const lines = [
      'Hello London Glazing & Construction Ltd,',
      '',
      'I would like to request a free quotation:',
      `Name: ${draft.fullName.trim()}`,
      `Telephone: ${draft.telephone.trim()}`,
      `Email: ${draft.email.trim()}`,
      `Postcode: ${draft.postcode.trim().toUpperCase()}`,
    ];
    if (draft.service) {
      lines.push(`Service: ${draft.service}`);
    }
    if (draft.details.trim()) {
      lines.push('', 'Details:', draft.details.trim());
    }
    lines.push('', 'I can follow up with photos or video in this chat if helpful.');

    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback not strictly needed; user can select preview text
    }
  };

  const handleReset = () => {
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setPreparedMessage(null);
    setCopied(false);
    onClearReference();
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore
    }
  };

  const whatsappHref = preparedMessage
    ? `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(preparedMessage)}`
    : `https://wa.me/${COMPANY.whatsappNumber}`;

  const emailHref = preparedMessage
    ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `Free Quote Enquiry — ${draft.postcode.trim().toUpperCase()}`
      )}&body=${encodeURIComponent(preparedMessage)}`
    : COMPANY.emailHref;

  const updateField = (field: keyof QuoteDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="quote"
      className="relative py-20 md:py-24 bg-[#052647] text-white blueprint-grid-dark overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Explanation Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#E0A938] mb-2">Free quotations</p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
              Request a free quote
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-200 max-w-md">
              Fill in your details, then send them to us on WhatsApp. Nothing reaches us
              until you press Send there. You can add photos or video in the same chat.
            </p>

            <dl className="mt-10 space-y-5 border-t border-white/20 pt-8 text-sm">
              <div>
                <dt className="text-[#E0A938] font-medium">Direct telephone</dt>
                <dd className="mt-1 flex flex-wrap gap-x-5 gap-y-1 font-mono tabular-nums text-white text-base">
                  <a href={COMPANY.phonePrimaryHref} className="hover:text-[#E0A938] transition-colors">
                    {COMPANY.phonePrimary}
                  </a>
                  <a href={COMPANY.phoneSecondaryHref} className="hover:text-[#E0A938] transition-colors">
                    {COMPANY.phoneSecondary}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#E0A938] font-medium">Email</dt>
                <dd className="mt-1 text-base text-white">
                  <a href={COMPANY.emailHref} className="hover:text-[#E0A938] transition-colors">
                    {COMPANY.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#E0A938] font-medium">Coverage</dt>
                <dd className="mt-1 text-base text-white">
                  {COMPANY.serviceArea}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Form & Preview Card */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-lg p-6 sm:p-8 shadow-xl">
            {!preparedMessage ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      autoComplete="name"
                      value={draft.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#15499F] focus:ring-[#15499F]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                    >
                      Telephone
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      autoComplete="tel"
                      value={draft.telephone}
                      onChange={(e) => updateField('telephone', e.target.value)}
                      placeholder="e.g. 07700 900123"
                      aria-invalid={Boolean(errors.telephone)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.telephone
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#15499F] focus:ring-[#15499F]/20'
                      }`}
                    />
                    {errors.telephone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.telephone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      autoComplete="email"
                      value={draft.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#15499F] focus:ring-[#15499F]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-postcode"
                      className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                    >
                      Property postcode
                    </label>
                    <input
                      id="quote-postcode"
                      type="text"
                      autoComplete="postal-code"
                      value={draft.postcode}
                      onChange={(e) => updateField('postcode', e.target.value)}
                      placeholder="e.g. IG3 9JP"
                      aria-invalid={Boolean(errors.postcode)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border rounded-md focus:bg-white focus:outline-none focus:ring-2 uppercase ${
                        errors.postcode
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#15499F] focus:ring-[#15499F]/20'
                      }`}
                    />
                    {errors.postcode && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.postcode}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                  >
                    Service needed (optional)
                  </label>
                  <select
                    id="quote-service"
                    value={draft.service}
                    onChange={(e) => updateField('service', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-md focus:bg-white focus:outline-none focus:border-[#15499F] focus:ring-2 focus:ring-[#15499F]/20"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-sm font-semibold text-[#0B1C36] mb-1.5"
                  >
                    Project details (optional)
                  </label>
                  <textarea
                    id="quote-details"
                    rows={3}
                    value={draft.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    placeholder="Briefly describe your windows, doors, repair, porch or building work..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-md focus:bg-white focus:outline-none focus:border-[#15499F] focus:ring-2 focus:ring-[#15499F]/20"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-[#03192E] bg-[#E0A938] hover:bg-[#C99226] rounded-md transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E0A938]"
                  >
                    Prepare my message
                  </button>
                  <span className="text-xs text-slate-500">
                    Nothing is sent until you confirm in WhatsApp or email.
                  </span>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-medium text-[#0B1C36]">
                      Your enquiry is ready
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Review the message below, then choose WhatsApp or email to send it.
                      You can attach photos or video once WhatsApp opens.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreparedMessage(null)}
                    className="text-sm font-medium text-[#15499F] hover:underline whitespace-nowrap shrink-0"
                  >
                    Edit details
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800 bg-slate-50 border border-slate-200 rounded-md p-4">
                  {preparedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send on WhatsApp
                  </a>

                  <a
                    href={emailHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B1C36] hover:bg-[#112A50] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Send via email
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy message
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-sm text-slate-500 hover:text-slate-800 ml-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Clear form
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
