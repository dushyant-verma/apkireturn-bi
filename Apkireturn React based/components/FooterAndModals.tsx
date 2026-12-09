'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Youtube,
  Share2,
  X,
  Check,
  Calendar,
  Layers,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '@/lib/apkireturn-data';

interface FooterAndModalsProps {
  consultOpen: boolean;
  consultTopic: string;
  onConsultTopicChange: (topic: string) => void;
  onOpenConsult: (topic?: string) => void;
  onCloseConsult: () => void;
  onOpenUIKit: () => void;
  modalsOnly?: boolean;
}

type LegalDocKey =
  | 'Privacy Policy'
  | 'Terms and Conditions'
  | 'Refund Policy'
  | 'Statutory Disclosures'
  | 'FAQs'
  | null;

const LEGAL_DOCS: Record<
  Exclude<LegalDocKey, null>,
  { title: string; body: string }
> = {
  'Privacy Policy': {
    title: 'Privacy Policy — H J Tax Solutions Pvt Ltd',
    body: 'ApkiReturn collects PAN, Aadhaar, financial statements, Form-16, AIS/TIS, and corporate KYC documents solely to execute the taxation, registration, or compliance service requested by the client. Client information is never sold or shared with unauthorized third-party marketers.',
  },
  'Terms and Conditions': {
    title: 'Terms and Conditions',
    body: 'All professional consultancy engagements on www.apkireturn.com are delivered by H J Tax Solutions Pvt Ltd. Filing timelines depend on timely client document submission and statutory portal availability (Income Tax Portal, GSTN, MCA, or IP India).',
  },
  'Refund Policy': {
    title: 'Refund Policy',
    body: 'Professional service fees are communicated upfront inclusive of applicable GST for ITR tiers. Once statutory preparation, computation review, or government form submission has commenced, refunds are evaluated strictly against unrendered service milestones.',
  },
  'Statutory Disclosures': {
    title: 'Statutory Disclosures & Non-Affiliation Notice',
    body: COMPANY_INFO.statutoryDisclaimer,
  },
  FAQs: {
    title: 'Frequently Asked Questions',
    body: '1. Which ITR plan should I choose? Basic (₹899 incl. GST) covers salaried income up to ₹25 Lakhs with house property and interest income. Elite (₹1,699) adds capital gains and multiple Form-16s up to ₹50 Lakhs. Premium (₹2,299) adds business/profession, F&O, crypto/VDA, and foreign assets disclosure. Ultimate (₹3,399) covers HNIs and foreign income with audit and multi-year record support. 2. Is ApkiReturn a government portal? No—ApkiReturn is an independent private consultancy operated by H J Tax Solutions Pvt Ltd.',
  },
};

const SERVICE_OPTIONS = [
  'Income Tax Return Filing — Basic (₹899)',
  'Income Tax Return Filing — Elite (₹1,699)',
  'Income Tax Return Filing — Premium (₹2,299)',
  'Income Tax Return Filing — Ultimate (₹3,399)',
  'GST Registration & Filing',
  'Company Incorporation (Pvt Ltd / LLP / OPC)',
  'ROC Compliance',
  'MSME (Udyam) Registration',
  'PAN & TAN Services',
  'Trademark Registration',
  'General Tax & Compliance Consultation',
];

export default function FooterAndModals({
  consultOpen,
  consultTopic,
  onConsultTopicChange,
  onOpenConsult,
  onCloseConsult,
  onOpenUIKit,
  modalsOnly = false,
}: FooterAndModalsProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDocKey>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  // Consultation Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10 AM – 1 PM IST)');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const effectiveService = consultTopic || 'General Tax & Compliance Consultation';

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText('https://apkireturn.com');
    } catch {
      // Clipboard fallback
    }
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digits = phone.replace(/\D/g, '');

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const handleCloseModal = () => {
    setSubmitted(false);
    setFormError(null);
    onCloseConsult();
  };

  return (
    <>
      {!modalsOnly && (
        <>
          {/* SECTION 14 — Final CTA (Lumio Centered Logo + High-Impact Urbanist Headline + Dual CTAs) */}
          <section className="py-24 sm:py-32 px-5 sm:px-10 bg-page-bg">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-9 sm:mb-11">
              <Image
                src="/assets/aistudio/image_68071d5d.png"
                alt="ApkiReturn — Expertise you can count on."
                width={180}
                height={52}
                className="h-[50px] sm:h-[58px] w-auto object-contain"
              />
            </div>

            <h2 className="font-display text-[36px] sm:text-[52px] lg:text-[66px] font-extrabold text-deep-navy tracking-[-0.035em] leading-[1.06] mb-6 max-w-4xl text-balance">
              Make Your Next Financial Decision a Simpler One.
            </h2>

            <p className="text-[16px] text-muted-ink max-w-xl mb-10 sm:mb-12 leading-relaxed">
              Work directly with our Chartered Accountant-led advisory team in
              Jaipur for personal ITR filing, GST compliance, company
              incorporation, and brand protection.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onOpenConsult('General Tax & Compliance Consultation')}
                className="bg-accent-orange hover:bg-[#df5b2c] text-white rounded-full transition-all duration-200 shrink-0 flex items-center justify-center px-8 text-xs h-[48px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap shadow-[0_12px_28px_rgba(241,106,58,0.28)]"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={() => onOpenConsult('Talk to a Chartered Accountant')}
                className="bg-white border border-deep-navy/25 text-deep-navy rounded-full hover:bg-deep-navy hover:text-white transition-all duration-200 shrink-0 flex items-center justify-center px-8 text-xs h-[48px] font-bold uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                Talk to an Expert
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — Footer & Statutory Disclosures (Lumio Footer Architecture adapted to ApkiReturn Deep Navy) */}
      <footer className="bg-deep-navy text-white pt-24 sm:pt-28 pb-12 sm:pb-16 px-5 sm:px-10 rounded-t-[40px] sm:rounded-t-[64px] relative z-20">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Multi-Column Directory mirroring Lumio spacing, uppercase headings & typography */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 mb-16 sm:mb-24">
            {/* Brand & Registered Contact Column */}
            <div className="lg:col-span-4 flex flex-col gap-6 pr-0 lg:pr-6">
              <a
                href="#top"
                aria-label="ApkiReturn home"
                className="inline-flex items-center w-fit bg-white rounded-2xl px-4 py-2.5 shadow-sm hover:opacity-95 transition-opacity"
              >
                <Image
                  src="/assets/aistudio/image_68071d5d.png"
                  alt="ApkiReturn — Expertise you can count on."
                  width={150}
                  height={44}
                  className="h-[38px] w-auto object-contain"
                />
              </a>

              <p className="text-[15px] text-white/60 max-w-sm leading-relaxed">
                Operated by{' '}
                <span className="text-white/90 font-medium">
                  {COMPANY_INFO.legalEntity}
                </span>
                . Chartered Accountant-led income tax filing, business
                registration, and corporate compliance solutions across India.
              </p>

              {/* Verified Contact Details */}
              <div className="space-y-3 text-[13px] text-white/70">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2.5 font-mono tabular-nums">
                  <Phone className="w-4 h-4 text-accent-orange shrink-0" />
                  <span>
                    <a
                      href="tel:+917665156000"
                      className="hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.phones[0]}
                    </a>
                    {' · '}
                    <a
                      href="tel:+919610406944"
                      className="hover:text-white transition-colors"
                    >
                      {COMPANY_INFO.phones[1]}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-accent-orange shrink-0" />
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              </div>

              {/* Lumio-style Circular Outlined Social Media Icons */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://apkireturn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ApkiReturn Official Website"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Globe className="w-[18px] h-[18px]" />
                </a>
                <a
                  href="https://www.youtube.com/@apkireturn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ApkiReturn YouTube Channel"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Youtube className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  aria-label="Email ApkiReturn"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Mail className="w-[18px] h-[18px]" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  aria-label="Copy ApkiReturn website link"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  {linkCopied ? (
                    <Check className="w-[18px] h-[18px] text-accent-orange" />
                  ) : (
                    <Share2 className="w-[18px] h-[18px]" />
                  )}
                </button>
                {linkCopied && (
                  <span className="text-xs text-white/75">Link copied</span>
                )}
              </div>

              <div className="font-mono text-[11px] text-white/45 space-y-1 tabular-nums pt-1">
                <p>CIN: {COMPANY_INFO.cin}</p>
                <p>GSTIN: {COMPANY_INFO.gstin}</p>
              </div>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <h4 className="text-white mb-6 uppercase tracking-widest text-[11px] font-bold">
                Company
              </h4>
              <ul className="flex flex-col gap-4 text-[15px]">
                <li>
                  <a
                    href="#trust-credibility"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenConsult('General Tax & Compliance Consultation')
                    }
                    className="text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <a
                    href="#experts"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    Our Experts
                  </a>
                </li>
              </ul>
            </div>

            {/* Individual Services Column */}
            <div className="lg:col-span-2">
              <h4 className="text-white mb-6 uppercase tracking-widest text-[11px] font-bold">
                Individual Services
              </h4>
              <ul className="flex flex-col gap-4 text-[15px]">
                <li>
                  <a
                    href="#itr-plans"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    Income Tax Return Filing
                  </a>
                </li>
                <li>
                  <a
                    href="#service-discovery"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    PAN Services
                  </a>
                </li>
                <li>
                  <a
                    href="#service-discovery"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    GST Services
                  </a>
                </li>
              </ul>
            </div>

            {/* Business Services Column */}
            <div className="lg:col-span-2">
              <h4 className="text-white mb-6 uppercase tracking-widest text-[11px] font-bold">
                Business Services
              </h4>
              <ul className="flex flex-col gap-4 text-[15px]">
                {[
                  'Company Registration',
                  'LLP Registration',
                  'ROC Compliance',
                  'Trademark Registration',
                  'MSME Registration',
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#service-discovery"
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div className="lg:col-span-2">
              <h4 className="text-white mb-6 uppercase tracking-widest text-[11px] font-semibold">
                Resources
              </h4>
              <ul className="flex flex-col gap-4 text-[15px]">
                <li>
                  <a
                    href="#articles"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    Articles
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('FAQs')}
                    className="text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    Guides
                  </a>
                </li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenUIKit}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-semibold text-white/90 hover:bg-white hover:text-deep-navy transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Master UI Kit
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Statutory Disclosures Strip */}
          <div className="py-6 border-t border-white/10 mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-accent-orange mb-2">
              Statutory Disclosures
            </p>
            <p className="text-xs text-white/60 leading-relaxed max-w-5xl">
              {COMPANY_INFO.statutoryDisclaimer}
            </p>
          </div>

          {/* Lumio Bottom Copyright & Legal Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[12px] text-white/45">
              © {new Date().getFullYear()} {COMPANY_INFO.legalEntity}{' '}
              (ApkiReturn). All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
              {(
                [
                  'Privacy Policy',
                  'Terms and Conditions',
                  'Refund Policy',
                  'Statutory Disclosures',
                ] as const
              ).map((doc) => (
                <button
                  key={doc}
                  type="button"
                  onClick={() => setLegalDoc(doc)}
                  className="text-[12px] text-white/45 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {doc}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
        </>
      )}

      {/* Talk to an Expert Consultation Modal */}
      <AnimatePresence>
        {consultOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deep-navy/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="consult-modal-title"
              className="bg-white-card rounded-[32px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9 shadow-2xl border border-line/60"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold text-secondary-blue mb-1">
                    H J Tax Solutions Pvt Ltd · Jaipur Advisory Desk
                  </p>
                  <h3
                    id="consult-modal-title"
                    className="font-display text-2xl font-bold text-deep-navy"
                  >
                    Talk to an ApkiReturn Expert
                  </h3>
                  <p className="text-sm text-muted-ink mt-1">
                    Share your requirement and a qualified tax or compliance
                    advisor will reach out.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close consultation modal"
                  className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink hover:bg-light-blue cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {submitted ? (
                <div className="rounded-2xl bg-page-bg border border-line p-6 text-center">
                  <div className="w-11 h-11 rounded-full bg-deep-navy text-white flex items-center justify-center mx-auto mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-deep-navy mb-2">
                    Consultation Request Received
                  </h4>
                  <p className="text-sm text-muted-ink leading-relaxed mb-4">
                    Thank you, <span className="font-semibold text-ink">{fullName}</span>.
                    Our advisory team will contact you regarding{' '}
                    <span className="font-semibold text-ink">{effectiveService}</span>{' '}
                    during <span className="font-semibold text-ink">{preferredSlot}</span>.
                  </p>
                  <p className="text-xs text-muted-ink font-mono tabular-nums mb-6">
                    Direct Desk: {COMPANY_INFO.phones[0]} · {COMPANY_INFO.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-6 py-2.5 rounded-full bg-deep-navy text-white text-xs font-semibold hover:bg-primary-blue cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="consult-service"
                      className="block text-xs font-semibold text-deep-navy mb-1.5"
                    >
                      Service or ITR Plan
                    </label>
                    <select
                      id="consult-service"
                      value={effectiveService}
                      onChange={(e) => onConsultTopicChange(e.target.value)}
                      className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    >
                      {!SERVICE_OPTIONS.includes(effectiveService) && (
                        <option value={effectiveService}>
                          {effectiveService}
                        </option>
                      )}
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block text-xs font-semibold text-deep-navy mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-semibold text-deep-navy mb-1.5"
                      >
                        Mobile number
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-xs font-semibold text-deep-navy mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.in"
                        className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-deep-navy mb-2">
                      Preferred callback window
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Morning (10 AM – 1 PM IST)',
                        'Afternoon (2 PM – 6 PM IST)',
                      ].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setPreferredSlot(slot)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-colors ${
                            preferredSlot === slot
                              ? 'bg-deep-navy text-white border-deep-navy'
                              : 'bg-page-bg text-ink border-line hover:bg-light-blue'
                          }`}
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{slot}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-red-700 font-medium">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-5 py-2.5 rounded-full border border-line text-xs font-semibold text-ink hover:bg-light-blue cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-accent-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-[#df5b2c] cursor-pointer"
                    >
                      Request Callback
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legal & Statutory Disclosures Modal */}
      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deep-navy/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLegalDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              className="bg-white-card rounded-[32px] max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-line/60"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="font-display text-xl font-bold text-deep-navy">
                  {LEGAL_DOCS[legalDoc].title}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal dialog"
                  className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink hover:bg-light-blue cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-ink/85 leading-relaxed mb-6">
                {LEGAL_DOCS[legalDoc].body}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  className="px-5 py-2 rounded-full bg-deep-navy text-white text-xs font-semibold hover:bg-primary-blue cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
