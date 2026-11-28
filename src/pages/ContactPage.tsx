import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Copy, Check, ExternalLink } from 'lucide-react';
import { useRouter } from '../lib/router';
import { BRAND } from '../data/siteContent';
import { LinkedInIcon } from '../components/LinkedInIcon';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const INTEREST_OPTIONS = [
  'Food Waste Tracker / Food Cost Intelligence',
  'Stitch Manager',
  'GTM as a Service',
  'General Inquiry / Partnership',
];

function mapInterestQuery(param: string | null): string {
  if (!param) return INTEREST_OPTIONS[0];
  const lower = param.toLowerCase();
  if (lower.includes('food')) return INTEREST_OPTIONS[0];
  if (lower.includes('stitch')) return INTEREST_OPTIONS[1];
  if (lower.includes('gtm')) return INTEREST_OPTIONS[2];
  return INTEREST_OPTIONS[3];
}

export function ContactPage() {
  const { getQueryParam } = useRouter();
  const initialInterest = mapInterestQuery(getQueryParam('interest'));

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: initialInterest,
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedInquiry, setPreparedInquiry] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const q = getQueryParam('interest');
    if (q) {
      setForm((prev) => ({ ...prev, interest: mapInterestQuery(q) }));
    }
  }, [getQueryParam]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your inquiry (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Static-site architecture: prepares a structured inquiry summary and mailto link
    // rather than pretending a backend database persisted the submission.
    // To wire a future API endpoint, replace this block with a fetch('/api/contact', ...).
    setPreparedInquiry({ ...form });
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(
      `[HaTu Labs Inquiry] ${data.interest} — ${data.name}${
        data.company ? ` (${data.company})` : ''
      }`
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.name}`,
        `Company: ${data.company || 'Not specified'}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || 'Not specified'}`,
        `Interest: ${data.interest}`,
        '',
        'Message:',
        data.message,
      ].join('\n')
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const handleCopySummary = async () => {
    if (!preparedInquiry) return;
    const text = [
      `To: ${BRAND.email}`,
      `Subject: [HaTu Labs Inquiry] ${preparedInquiry.interest}`,
      `Name: ${preparedInquiry.name}`,
      `Company: ${preparedInquiry.company || 'Not specified'}`,
      `Email: ${preparedInquiry.email}`,
      `Phone: ${preparedInquiry.phone || 'Not specified'}`,
      `Interest: ${preparedInquiry.interest}`,
      `Message: ${preparedInquiry.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback unavailable in restricted contexts
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-medium text-[#737373]">
              Contact HaTu Labs · Product Demos & GTM Inquiries
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717]">
              Talk to our team
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              Reach out to request a walkthrough of Food Cost Intelligence or Stitch Manager, or to discuss building a predictable GTM engine for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-6 sm:p-8 space-y-6">
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-[#171717]">
                    Direct Channels
                  </h2>
                  <p className="text-sm text-[#525252]">
                    Connect directly by phone or email with our team.
                  </p>
                </div>

                <div className="space-y-5 pt-2 border-t border-[#F0F0EC]">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-9 h-9 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0 group-hover:border-[#F26A21] transition-colors">
                      <Phone className="w-4 h-4 text-[#F26A21]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#737373]">Telephone</div>
                      <div className="text-base font-semibold text-[#171717] group-hover:text-[#F26A21] transition-colors tabular-nums">
                        {BRAND.phone}
                      </div>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-9 h-9 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0 group-hover:border-[#F26A21] transition-colors">
                      <Mail className="w-4 h-4 text-[#F26A21]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#737373]">Email</div>
                      <div className="text-base font-semibold text-[#171717] group-hover:text-[#F26A21] transition-colors break-all">
                        {BRAND.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={BRAND.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 group"
                  >
                    <div className="w-9 h-9 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0 group-hover:border-[#F26A21] transition-colors">
                      <LinkedInIcon className="w-4 h-4 text-[#F26A21]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#737373]">LinkedIn</div>
                      <div className="text-base font-semibold text-[#171717] group-hover:text-[#F26A21] transition-colors">
                        HaTu Labs Company Page
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E5E5E0] rounded-lg p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold text-[#171717]">
                    Locations
                  </h2>
                  <p className="text-sm text-[#525252]">
                    Operating out of two centers in India.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-[#F0F0EC]">
                  {BRAND.locations.map((loc) => (
                    <div key={loc.city} className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#F26A21] mt-1 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-[#171717]">
                          {loc.city}
                        </div>
                        <div className="text-xs text-[#525252]">
                          {loc.region}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-6 sm:p-8">
                {!preparedInquiry ? (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="space-y-1 pb-4 border-b border-[#F0F0EC]">
                      <h2 className="text-xl font-semibold text-[#171717]">
                        Send an Inquiry
                      </h2>
                      <p className="text-xs text-[#666666]">
                        This static website prepares a formatted email inquiry directly addressed to {BRAND.email}—no third-party form tracker or hidden database is used.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#171717] mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Your full name"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                        />
                        {errors.name && (
                          <p className="text-xs text-[#DC2626] mt-1">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-medium text-[#171717] mb-1.5"
                        >
                          Company / Business Name
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, company: e.target.value }))
                          }
                          placeholder="Restaurant, boutique, or SaaS team"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#171717] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                        />
                        {errors.email && (
                          <p className="text-xs text-[#DC2626] mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-medium text-[#171717] mb-1.5"
                        >
                          Phone
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+91 ..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="block text-xs font-medium text-[#171717] mb-1.5"
                      >
                        Service / Product Interest
                      </label>
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, interest: e.target.value }))
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                      >
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#171717] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Share a brief overview of your operations, goals, or questions..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CE] rounded-md focus:outline-none focus:border-[#F26A21]"
                      />
                      {errors.message && (
                        <p className="text-xs text-[#DC2626] mt-1">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#737373]">
                        Or email directly at{' '}
                        <a
                          href={BRAND.emailHref}
                          className="text-[#171717] font-medium hover:text-[#F26A21] underline"
                        >
                          {BRAND.email}
                        </a>
                      </span>
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Prepare Email Inquiry
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-2 pb-4 border-b border-[#F0F0EC]">
                      <div className="text-xs font-medium text-[#F26A21]">
                        Ready to Send via Your Email Client
                      </div>
                      <h2 className="text-2xl font-semibold text-[#171717]">
                        Inquiry Formatted for {BRAND.email}
                      </h2>
                      <p className="text-sm text-[#525252] leading-relaxed">
                        Because this is a pure static site with no server backend, nothing has been stored remotely. Click below to open your email client with every field pre-filled, or copy the summary directly.
                      </p>
                    </div>

                    <div className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-4 space-y-2 text-xs text-[#171717]">
                      <div>
                        <span className="text-[#737373]">Name: </span>
                        <span className="font-medium">{preparedInquiry.name}</span>
                      </div>
                      {preparedInquiry.company && (
                        <div>
                          <span className="text-[#737373]">Company: </span>
                          <span className="font-medium">{preparedInquiry.company}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-[#737373]">Email: </span>
                        <span className="font-medium">{preparedInquiry.email}</span>
                      </div>
                      {preparedInquiry.phone && (
                        <div>
                          <span className="text-[#737373]">Phone: </span>
                          <span className="font-medium">{preparedInquiry.phone}</span>
                        </div>
                      )}
                      <div>
                        <span className="text-[#737373]">Interest: </span>
                        <span className="font-medium">{preparedInquiry.interest}</span>
                      </div>
                      <div className="pt-2 border-t border-[#E5E5E0]">
                        <div className="text-[#737373] mb-1">Message:</div>
                        <p className="whitespace-pre-wrap leading-relaxed">
                          {preparedInquiry.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref(preparedInquiry)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap"
                      >
                        <span>Open in Email Client</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#171717] bg-white border border-[#D4D4CE] hover:border-[#171717] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#16A34A]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Inquiry</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreparedInquiry(null)}
                        className="px-4 py-2.5 text-sm font-medium text-[#525252] hover:text-[#171717] cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
