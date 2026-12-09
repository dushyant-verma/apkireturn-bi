'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Award,
  Phone,
  Mail,
} from 'lucide-react';
import {
  ARTICLES_COLLECTION,
  COMPANY_INFO,
  DISCOVERY_SERVICES,
  FAQ_ITEMS,
  ITR_PLANS,
  TESTIMONIALS_COLLECTION,
} from '@/lib/apkireturn-data';

interface MasterUIKitViewProps {
  onBackToHomepage: () => void;
  onOpenConsult: (topic?: string) => void;
}

const COLOR_TOKENS = [
  { name: 'Deep Navy', token: '--color-deep-navy', hex: '#0B2142', role: 'Headings, Dark Footer, Primary Navy CTAs', darkText: false },
  { name: 'Primary Blue', token: '--color-primary-blue', hex: '#123B70', role: 'Nav links, Interactive gradients, Active states', darkText: false },
  { name: 'Secondary Blue', token: '--color-secondary-blue', hex: '#1769AA', role: 'Eyebrows, Focus rings, Hover links, Icons', darkText: false },
  { name: 'Light Blue', token: '--color-light-blue', hex: '#EAF3FC', role: 'Icon containers, Soft hover surfaces, Callouts', darkText: true },
  { name: 'Page Background', token: '--color-page-bg', hex: '#F7F9FC', role: 'Global light canvas & seamless header surface', darkText: true },
  { name: 'Pure White', token: '--color-white-card', hex: '#FFFFFF', role: 'Elevated cards, Modals, Search bar, Logo badge', darkText: true },
  { name: 'Accent Orange', token: '--color-accent-orange', hex: '#F16A3A', role: 'Primary Get Started CTAs & key highlights', darkText: false },
  { name: 'Primary Text', token: '--color-ink', hex: '#182536', role: 'Primary readable body copy & form values', darkText: false },
  { name: 'Secondary Text', token: '--color-muted-ink', hex: '#64748B', role: 'Supporting descriptions, metadata & captions', darkText: false },
  { name: 'Hairline Border', token: '--color-line', hex: '#D8E4F0', role: 'Card borders, table dividers & subtle inputs', darkText: true },
];

const TYPOGRAPHY_SCALE = [
  { label: 'Hero Display (H1)', size: '64px / 1.06', weight: '800 ExtraBold', tracking: '-0.035em', sample: 'Financial Clarity. Business Confidence.' },
  { label: 'Section Heading (H2)', size: '42px / 1.12', weight: '700 Bold', tracking: '-0.025em', sample: 'Structured solutions for every stage.' },
  { label: 'Card Heading (H3)', size: '24px / 1.25', weight: '700 Bold', tracking: '-0.015em', sample: 'Income Tax Return Filing Plans' },
  { label: 'Lead Paragraph', size: '18px / 1.60', weight: '400 Regular', tracking: '0em', sample: 'Expert-led tax filing, business registration, and ongoing corporate compliance across India.' },
  { label: 'Body Copy', size: '15px / 1.60', weight: '400–500', tracking: '0em', sample: 'Every filing is verified by qualified Chartered Accountants at H J Tax Solutions Pvt Ltd.' },
  { label: 'Section Eyebrow', size: '12px / 1.30', weight: '700 Bold', tracking: '+0.14em', sample: 'SERVICE DISCOVERY · CA-LED ADVISORY' },
  { label: 'Tabular Pricing', size: '38px / 1.00', weight: '700 Bold', tracking: '-0.03em', sample: '₹899 · ₹1,699 · ₹2,299 · ₹3,399' },
];

const SPACING_TOKENS = [
  { token: '4px', tailwind: 'p-1 / gap-1', usage: 'Micro icon offsets & tight metadata gaps' },
  { token: '8px', tailwind: 'p-2 / gap-2', usage: 'Segmented filter gaps & compact chips' },
  { token: '16px', tailwind: 'p-4 / gap-4', usage: 'Form field rhythm & button groups' },
  { token: '24px', tailwind: 'p-6 / gap-6', usage: 'Standard card grid gutters & inner list rhythm' },
  { token: '32px', tailwind: 'p-8 / gap-8', usage: 'Primary card padding & asymmetric column split' },
  { token: '80–112px', tailwind: 'py-20 sm:py-28', usage: 'Section vertical cadence across desktop & mobile' },
];

const MERN_COLLECTIONS = [
  {
    collection: 'services',
    component: 'ServiceDiscoverySection.tsx',
    fields: '_id, slug, pillar (start|run|protect|individual), title, shortDesc, audience, scope[], documentsRequired[]',
  },
  {
    collection: 'itr_plans',
    component: 'ITRPricingSection.tsx',
    fields: '_id, id (basic|elite|premium|ultimate), name, price, originalPrice, taxNote, incomeLimit, incomeSources, features[]',
  },
  {
    collection: 'experts',
    component: 'ExpertsSection.tsx',
    fields: '_id, name, credentials, role, specialties[], bio',
  },
  {
    collection: 'articles',
    component: 'ArticlesAndTestimonials.tsx',
    fields: '_id, slug, category, readTime, title, excerpt, image, content[]',
  },
  {
    collection: 'consultation_leads',
    component: 'FooterAndModals.tsx',
    fields: 'fullName, phone, email, serviceTopic, preferredSlot, createdAt',
  },
];

export default function MasterUIKitView({
  onBackToHomepage,
  onOpenConsult,
}: MasterUIKitViewProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sampleSearch, setSampleSearch] = useState('');
  const [sampleSelect, setSampleSelect] = useState('ITR Elite Plan (₹1,699)');

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="min-h-screen bg-page-bg text-ink">
      {/* Sticky Top Specification Bar */}
      <header className="sticky top-0 z-40 bg-page-bg/95 backdrop-blur-md border-b border-line/80">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToHomepage}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-xs font-bold text-deep-navy hover:bg-light-blue transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Homepage
            </button>
            <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-line">
              <Image
                src="/assets/aistudio/image_68071d5d.png"
                alt="ApkiReturn"
                width={108}
                height={32}
                className="h-[30px] w-auto object-contain"
              />
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-secondary-blue">
                02 — Master UI Kit
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            {[
              { href: '#kit-colors', label: 'Colours' },
              { href: '#kit-typography', label: 'Urbanist' },
              { href: '#kit-buttons', label: 'Buttons' },
              { href: '#kit-cards', label: 'Cards' },
              { href: '#kit-forms', label: 'Forms' },
              { href: '#kit-mern', label: 'MERN Spec' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hidden md:inline-block px-3 py-1.5 rounded-full text-xs font-semibold text-primary-blue hover:bg-light-blue transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onOpenConsult('General Tax & Compliance Consultation')}
              className="px-5 py-2 rounded-full bg-accent-orange hover:bg-[#df5b2c] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-5 sm:px-10 py-14 sm:py-20 space-y-20">
        {/* Intro Banner */}
        <section className="rounded-[36px] bg-white-card border border-line/80 p-8 sm:p-12 shadow-[0_14px_40px_rgba(11,33,66,0.05)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
                Deliverable 02 · Complete Design System
              </p>
              <h1 className="font-display text-[34px] sm:text-[48px] leading-[1.08] font-extrabold tracking-[-0.03em] text-deep-navy mb-4">
                ApkiReturn Master UI Kit — Urbanist Edition
              </h1>
              <p className="text-[15px] sm:text-base text-muted-ink leading-relaxed">
                Reusable tokens, typography scale, interactive controls, card
                patterns, and frontend-ready MERN data contracts powering the
                ApkiReturn homepage. Every specimen below reflects the live
                production stylesheet and verified {COMPANY_INFO.legalEntity}{' '}
                brand system.
              </p>
            </div>
            <div className="bg-page-bg border border-line rounded-3xl p-6 flex flex-col items-start gap-3 shrink-0">
              <Image
                src="/assets/aistudio/image_68071d5d.png"
                alt="ApkiReturn Official Logo"
                width={168}
                height={50}
                className="h-[46px] w-auto object-contain"
              />
              <p className="text-xs text-muted-ink">
                Original logo lockup · Never distorted or recoloured
              </p>
            </div>
          </div>
        </section>

        {/* 01 & 02 — Colour Palette + Gradient System */}
        <section id="kit-colors" className="scroll-mt-24 space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              01 &amp; 02 · Colour Palette &amp; Gradients
            </p>
            <h2 className="font-display text-3xl font-bold text-deep-navy">
              ApkiReturn Brand Tokens
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COLOR_TOKENS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => handleCopyHex(c.hex)}
                className="group text-left bg-white-card rounded-2xl border border-line/80 overflow-hidden shadow-[0_6px_20px_rgba(11,33,66,0.04)] hover:border-secondary-blue transition-all cursor-pointer"
              >
                <div
                  className="h-24 p-3 flex items-end justify-between border-b border-line/40"
                  style={{ backgroundColor: c.hex }}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      c.darkText ? 'text-deep-navy' : 'text-white'
                    }`}
                  >
                    {c.hex}
                  </span>
                  <span
                    className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                      c.darkText ? 'text-deep-navy/80' : 'text-white/85'
                    }`}
                  >
                    {copiedHex === c.hex ? (
                      <>
                        <Check className="w-3 h-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                      </>
                    )}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold text-deep-navy">{c.name}</p>
                  <p className="font-mono text-[11px] text-secondary-blue mb-1.5">
                    {c.token}
                  </p>
                  <p className="text-xs text-muted-ink leading-snug">{c.role}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Gradient System */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-3xl p-6 text-white bg-gradient-to-br from-deep-navy via-primary-blue to-[#144a7e] shadow-[0_14px_34px_rgba(11,33,66,0.18)]">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-orange mb-1">
                Primary Architectural Gradient
              </p>
              <p className="font-mono text-xs text-white/80">
                #0B2142 → #123B70 → #144A7E
              </p>
              <p className="text-xs text-white/70 mt-3">
                Used for Security band, Matched ITR plan, and How It Works
                deliverable showcase.
              </p>
            </div>
            <div className="rounded-3xl p-6 text-deep-navy bg-gradient-to-br from-white via-page-bg to-light-blue border border-line">
              <p className="text-xs font-bold uppercase tracking-wider text-secondary-blue mb-1">
                Soft Surface Elevation Gradient
              </p>
              <p className="font-mono text-xs text-muted-ink">
                #FFFFFF → #F7F9FC → #EAF3FC
              </p>
              <p className="text-xs text-muted-ink mt-3">
                Used for subtle panel transitions, image placeholders, and hover
                highlights.
              </p>
            </div>
            <div className="rounded-3xl p-6 text-white bg-gradient-to-r from-secondary-blue to-accent-orange">
              <p className="text-xs font-bold uppercase tracking-wider text-white/90 mb-1">
                Active Progress Track Gradient
              </p>
              <p className="font-mono text-xs text-white/85">
                #1769AA → #F16A3A
              </p>
              <p className="text-xs text-white/85 mt-3">
                Used sparingly on Lumio vertical active-step indicators (3px
                track).
              </p>
            </div>
          </div>
        </section>

        {/* 03 & 04 — Urbanist Typography Scale + Spacing & Responsive Grid */}
        <section id="kit-typography" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white-card rounded-[32px] border border-line/80 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              03 · Global Typography — Urbanist
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-2">
              Type Scale &amp; Weight Hierarchy
            </h2>
            <p className="text-sm text-muted-ink mb-6">
              Urbanist loaded via <code className="font-mono text-xs bg-page-bg px-1.5 py-0.5 rounded">next/font/google</code> in weights 400, 500, 600, 700, and 800.
            </p>

            <div className="divide-y divide-line/70">
              {TYPOGRAPHY_SCALE.map((row) => (
                <div key={row.label} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-ink mb-1.5">
                    <span className="font-bold text-primary-blue">{row.label}</span>
                    <span className="font-mono tabular-nums">
                      {row.size} · {row.weight} · {row.tracking}
                    </span>
                  </div>
                  <p
                    className={`text-deep-navy ${
                      row.label.includes('H1')
                        ? 'text-2xl sm:text-3xl font-extrabold tracking-[-0.035em]'
                        : row.label.includes('H2')
                          ? 'text-xl sm:text-2xl font-bold tracking-[-0.025em]'
                          : row.label.includes('H3')
                            ? 'text-lg font-bold'
                            : row.label.includes('Eyebrow')
                              ? 'text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue'
                              : row.label.includes('Pricing')
                                ? 'text-2xl font-extrabold tabular-nums'
                                : 'text-sm text-ink'
                    }`}
                  >
                    {row.sample}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white-card rounded-[32px] border border-line/80 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
                04 · Spacing &amp; Layout Grid
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-deep-navy mb-6">
                Responsive Rules
              </h2>

              <div className="grid grid-cols-3 gap-3 mb-7">
                {[
                  { bp: 'Desktop', width: '1440px', cols: '12 cols' },
                  { bp: 'Tablet', width: '768px', cols: '8 cols' },
                  { bp: 'Mobile', width: '375px', cols: '4 cols' },
                ].map((grid) => (
                  <div
                    key={grid.bp}
                    className="rounded-2xl bg-page-bg border border-line p-3.5 text-center"
                  >
                    <p className="text-xs font-bold text-deep-navy">{grid.bp}</p>
                    <p className="font-mono text-sm font-bold text-secondary-blue tabular-nums mt-0.5">
                      {grid.width}
                    </p>
                    <p className="text-[11px] text-muted-ink">{grid.cols}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {SPACING_TOKENS.map((s) => (
                  <div
                    key={s.token}
                    className="flex items-start justify-between gap-4 pb-3 border-b border-line/60 last:border-b-0"
                  >
                    <div>
                      <p className="font-mono text-xs font-bold text-deep-navy">
                        {s.token}{' '}
                        <span className="font-normal text-secondary-blue">
                          ({s.tailwind})
                        </span>
                      </p>
                      <p className="text-xs text-muted-ink mt-0.5">{s.usage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-line/70">
              <p className="text-xs font-bold text-deep-navy mb-2">
                Corner Radii &amp; Shadows
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-mono text-primary-blue">
                <span className="px-2.5 py-1 rounded-xl bg-page-bg border border-line">
                  Inputs: 12px
                </span>
                <span className="px-2.5 py-1 rounded-2xl bg-page-bg border border-line">
                  Sub-cards: 24px
                </span>
                <span className="px-2.5 py-1 rounded-3xl bg-page-bg border border-line">
                  Lumio Cards: 32–40px
                </span>
                <span className="px-2.5 py-1 rounded-full bg-page-bg border border-line">
                  CTAs: 9999px
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 05 & 06 — Buttons, Badges & Navigation Specimen */}
        <section id="kit-buttons" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              05 &amp; 06 · Interactive Controls, Badges &amp; Header Specimen
            </p>
            <h2 className="font-display text-3xl font-bold text-deep-navy">
              Buttons, States &amp; Navigation
            </h2>
          </div>

          <div className="bg-white-card rounded-[32px] border border-line/80 p-7 sm:p-9 space-y-8">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenConsult('UI Kit CTA Test')}
                className="bg-accent-orange hover:bg-[#df5b2c] text-white rounded-full px-6 h-[44px] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_22px_rgba(241,106,58,0.26)] transition-all"
              >
                Accent Orange CTA
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                className="bg-deep-navy hover:bg-primary-blue text-white rounded-full px-6 h-[44px] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer transition-all"
              >
                Primary Navy CTA
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                className="bg-white border border-deep-navy/25 text-deep-navy hover:bg-light-blue rounded-full px-6 h-[44px] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer transition-all"
              >
                Secondary Outlined
              </button>
              <button
                type="button"
                className="text-primary-blue hover:text-accent-orange text-xs font-bold inline-flex items-center gap-1.5 px-3 py-2 cursor-pointer transition-colors"
              >
                Inline Text Action
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled
                className="bg-line/70 text-muted-ink rounded-full px-6 h-[44px] text-xs font-bold uppercase tracking-wider cursor-not-allowed"
              >
                Disabled State
              </button>
            </div>

            {/* Seamless Header Specimen */}
            <div className="rounded-2xl bg-page-bg border border-line p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <Image
                  src="/assets/aistudio/image_68071d5d.png"
                  alt="ApkiReturn header specimen"
                  width={118}
                  height={34}
                  className="h-[32px] w-auto object-contain"
                />
                <div className="hidden md:flex items-center gap-5 text-xs font-bold text-primary-blue">
                  <span>Company ▾</span>
                  <span>Individual Services ▾</span>
                  <span>Business Services ▾</span>
                  <span>Resources ▾</span>
                  <span>Contact</span>
                </div>
              </div>
              <span className="px-4 py-2 rounded-full bg-accent-orange text-white text-xs font-bold">
                Get Started
              </span>
            </div>

            {/* Icon Set & Status Labels */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-line/70">
              <div className="flex flex-wrap items-center gap-3">
                {[ShieldCheck, Lock, FileText, Award, Search, Layers, Phone, Mail].map(
                  (Icon, idx) => (
                    <span
                      key={idx}
                      className="w-10 h-10 rounded-xl bg-light-blue text-primary-blue flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  )
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-light-blue text-primary-blue text-xs font-bold">
                  Category Label
                </span>
                <span className="px-3 py-1 rounded-full bg-deep-navy text-white text-xs font-bold">
                  Active Tab Pill
                </span>
                <span className="px-3 py-1 rounded-full bg-accent-orange/15 text-accent-orange text-xs font-bold">
                  Matched Tier
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 07 & 08 — Live Component Specimens: Service, Pricing, Article & Testimonial Cards */}
        <section id="kit-cards" className="scroll-mt-24 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              07 &amp; 08 · Card Architecture Specimens
            </p>
            <h2 className="font-display text-3xl font-bold text-deep-navy">
              Service, Pricing, Editorial &amp; Quote Cards
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Service Card Specimen */}
            <div className="bg-white-card rounded-[28px] border border-line/80 p-7 shadow-[0_10px_30px_rgba(11,33,66,0.05)] flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-secondary-blue mb-2">
                  Service Card Specimen
                </p>
                <h3 className="font-display text-xl font-bold text-deep-navy mb-2">
                  {DISCOVERY_SERVICES[0].title}
                </h3>
                <p className="text-sm text-muted-ink leading-relaxed mb-5">
                  {DISCOVERY_SERVICES[0].shortDesc}
                </p>
                <ul className="space-y-2 mb-6">
                  {DISCOVERY_SERVICES[0].scope.slice(0, 3).map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-ink">
                      <Check className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenConsult(DISCOVERY_SERVICES[0].title)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-blue hover:text-accent-orange cursor-pointer"
              >
                Explore Scope <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Highlighted ITR Pricing Card Specimen */}
            <div className="rounded-[28px] bg-gradient-to-b from-deep-navy to-primary-blue text-white p-7 shadow-[0_20px_48px_rgba(11,33,66,0.2)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-light-blue/80">
                    Pricing Card Specimen
                  </p>
                  <span className="text-[11px] font-bold text-accent-orange">
                    Matched Tier
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold mb-1">
                  {ITR_PLANS[1].name}
                </h3>
                <div className="flex items-baseline gap-2 mb-4 pb-4 border-b border-white/15">
                  <span className="font-display text-3xl font-extrabold tabular-nums">
                    {ITR_PLANS[1].price}
                  </span>
                  <span className="text-xs line-through text-white/45 tabular-nums">
                    {ITR_PLANS[1].originalPrice}
                  </span>
                  <span className="text-xs text-light-blue/80">
                    {ITR_PLANS[1].taxNote}
                  </span>
                </div>
                <ul className="space-y-2 mb-6">
                  {ITR_PLANS[1].features.slice(0, 3).map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-xs text-white/85"
                    >
                      <Check className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenConsult(`ITR ${ITR_PLANS[1].name} Plan (${ITR_PLANS[1].price})`)
                }
                className="w-full h-[42px] rounded-full bg-accent-orange hover:bg-[#df5b2c] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Choose {ITR_PLANS[1].name}
              </button>
            </div>

            {/* Editorial Article & Quote Specimen */}
            <div className="bg-white-card rounded-[28px] border border-line/80 p-7 shadow-[0_10px_30px_rgba(11,33,66,0.05)] flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-secondary-blue mb-2">
                  Article &amp; Quote Specimen
                </p>
                <h3 className="font-display text-lg font-bold text-deep-navy leading-snug mb-2">
                  {ARTICLES_COLLECTION[0].title}
                </h3>
                <p className="text-xs text-muted-ink leading-relaxed pb-5 mb-5 border-b border-line/70">
                  {ARTICLES_COLLECTION[0].excerpt}
                </p>
                <blockquote className="text-sm font-semibold text-deep-navy leading-relaxed mb-3">
                  &ldquo;{TESTIMONIALS_COLLECTION[0].quote}&rdquo;
                </blockquote>
              </div>
              <p className="text-xs text-muted-ink">
                — {TESTIMONIALS_COLLECTION[0].attribution}
              </p>
            </div>
          </div>
        </section>

        {/* 09 & 10 — Forms, Search, Dropdowns & Interactive FAQ Accordions */}
        <section id="kit-forms" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white-card rounded-[32px] border border-line/80 p-7 sm:p-9 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
                09 · Forms, Search &amp; Dropdown Controls
              </p>
              <h2 className="font-display text-2xl font-bold text-deep-navy">
                Input Components
              </h2>
            </div>

            {/* Search Input Specimen */}
            <div className="flex items-center gap-3 bg-page-bg rounded-full pl-4 pr-2 py-1.5 border border-line focus-within:border-secondary-blue focus-within:ring-4 focus-within:ring-light-blue transition-all">
              <Search className="w-4 h-4 text-secondary-blue shrink-0" />
              <input
                type="text"
                value={sampleSearch}
                onChange={(e) => setSampleSearch(e.target.value)}
                placeholder="Search ITR filing, GST, Pvt Ltd..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted-light focus:outline-none py-1.5"
              />
              <span className="px-4 py-1.5 rounded-full bg-deep-navy text-white text-xs font-bold">
                Search
              </span>
            </div>

            {/* Select Dropdown Specimen */}
            <div>
              <label
                htmlFor="uikit-select"
                className="block text-xs font-bold text-deep-navy mb-1.5"
              >
                Service / Plan Selector
              </label>
              <select
                id="uikit-select"
                value={sampleSelect}
                onChange={(e) => setSampleSelect(e.target.value)}
                className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                <option>ITR Basic Plan (₹899)</option>
                <option>ITR Elite Plan (₹1,699)</option>
                <option>ITR Premium Plan (₹2,299)</option>
                <option>ITR Ultimate Plan (₹3,399)</option>
                <option>Private Limited Incorporation</option>
              </select>
            </div>

            {/* Text Input Specimen */}
            <div>
              <label
                htmlFor="uikit-email"
                className="block text-xs font-bold text-deep-navy mb-1.5"
              >
                Business Email Field
              </label>
              <input
                id="uikit-email"
                type="email"
                placeholder="founder@company.in"
                className="w-full rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              />
            </div>
          </div>

          {/* Interactive FAQ Accordion Specimen */}
          <div className="lg:col-span-6 bg-white-card rounded-[32px] border border-line/80 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              10 · Accordions &amp; Disclosure Modules
            </p>
            <h2 className="font-display text-2xl font-bold text-deep-navy mb-6">
              Interactive FAQ Accordions
            </h2>

            <div className="divide-y divide-line/70">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm font-bold text-deep-navy">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-secondary-blue shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-accent-orange' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="text-xs sm:text-sm text-muted-ink leading-relaxed mt-2.5 pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11 & 12 — MERN Frontend-Ready Component & Schema Architecture */}
        <section
          id="kit-mern"
          className="scroll-mt-24 rounded-[36px] bg-deep-navy text-white p-8 sm:p-12 shadow-[0_24px_56px_rgba(11,33,66,0.2)]"
        >
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-orange mb-2">
              11 &amp; 12 · MERN-Ready Frontend Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Structured Collections &amp; Reusable React Component Map
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              This project ships as a clean frontend architecture prepared for
              future MongoDB, Express, and Node.js API integration. No live
              database backend is attached yet; typed data collections mirror
              target MongoDB document schemas using <code className="font-mono text-xs text-accent-orange">_id</code> keys.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-light-blue/80 uppercase tracking-wider text-[11px]">
                  <th className="py-3 pr-6 font-bold">MongoDB Collection</th>
                  <th className="py-3 pr-6 font-bold">React Component</th>
                  <th className="py-3 font-bold">Document Fields</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {MERN_COLLECTIONS.map((row) => (
                  <tr key={row.collection}>
                    <td className="py-3.5 pr-6 font-mono text-accent-orange font-semibold whitespace-nowrap">
                      {row.collection}
                    </td>
                    <td className="py-3.5 pr-6 font-mono text-white/90 whitespace-nowrap">
                      {row.component}
                    </td>
                    <td className="py-3.5 font-mono text-xs text-white/70">
                      {row.fields}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
