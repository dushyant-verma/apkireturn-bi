'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calculator,
  Check,
  ClipboardList,
  Copy,
  Eye,
  FileCheck2,
  FileText,
  Home,
  Lock,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DISCOVERY_SERVICES,
  ITR_PLANS,
} from '@/lib/apkireturn-data';
import {
  DesignPreviewModal,
  ScaledIframeThumbnail,
  type PreviewModalTarget,
} from './DesignPreviewFrame';

interface HomepageDesignCard {
  id: string;
  name: string;
  description: string;
  url: string;
  isInternal?: boolean;
}

const HOMEPAGE_DESIGNS: HomepageDesignCard[] = [
  {
    id: 'homepage-01',
    name: 'Homepage Design 01',
    description:
      'Interactive ApkiReturn homepage featuring live service discovery, ITR filing plans, CA & CFP leadership, and consultation booking.',
    url: '/homepage',
    isInternal: true,
  },
  {
    id: 'homepage-02',
    name: 'Homepage Design 02',
    description:
      'Centered editorial hero with instant service search, popular shortcuts, 4-column trust indicators, and full ITR filing plans.',
    url: '/api/design-resources?id=wf-homepage-standard',
  },
  {
    id: 'homepage-03',
    name: 'Homepage Design 03',
    description:
      'Asymmetric bento hero pairing a visual showcase with search, an integrated trust strip, and a sidebar rail for service categories.',
    url: '/api/design-resources?id=wf-homepage-bento',
  },
  {
    id: 'homepage-04',
    name: 'Homepage Design 04',
    description:
      'Two-column split editorial hero with left-aligned copy, alternating benefit sections, and a spacious 2x2 ITR pricing layout.',
    url: '/api/design-resources?id=wf-homepage-split',
  },
];

const BRAND_COLORS = [
  { name: 'Primary Navy', hex: '#123B70' },
  { name: 'Deep Navy', hex: '#0B2142' },
  { name: 'Secondary Blue', hex: '#1769AA' },
  { name: 'Light Blue', hex: '#EAF3FC' },
  { name: 'Background', hex: '#F7F9FC' },
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Accent Orange', hex: '#F16A3A' },
  { name: 'Primary Text', hex: '#182536' },
];

const TYPOGRAPHY_ITEMS = [
  {
    label: 'Hero Display',
    spec: 'Urbanist ExtraBold · 64px',
    sample: 'Financial Clarity. Business Confidence.',
    className:
      'text-2xl sm:text-4xl font-extrabold tracking-tight text-deep-navy',
  },
  {
    label: 'Section Heading',
    spec: 'Urbanist Bold · 42px',
    sample: 'Structured solutions for every stage.',
    className: 'text-xl sm:text-2xl font-bold tracking-tight text-deep-navy',
  },
  {
    label: 'Card Title',
    spec: 'Urbanist Bold · 22px',
    sample: 'Income Tax Return Filing Plans',
    className: 'text-lg font-bold text-deep-navy',
  },
  {
    label: 'Body Copy',
    spec: 'Urbanist Regular · 15px',
    sample:
      'Expert-led tax filing, GST compliance, and business registrations across India.',
    className: 'text-[15px] text-muted-ink leading-relaxed',
  },
  {
    label: 'Section Eyebrow',
    spec: 'Urbanist Bold · 12px · Uppercase',
    sample: 'CA-LED TAX & COMPLIANCE ADVISORY',
    className:
      'text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue',
  },
];

const UI_ICONS = [
  { label: 'Tax Filing', Icon: Calculator },
  { label: 'Compliance', Icon: FileCheck2 },
  { label: 'Incorporation', Icon: Building2 },
  { label: 'Advisory', Icon: Briefcase },
  { label: 'Security', Icon: ShieldCheck },
  { label: 'Trust', Icon: Award },
  { label: 'Experts', Icon: Users },
  { label: 'Privacy', Icon: Lock },
];

export default function DesignHubApp() {
  const [previewTarget, setPreviewTarget] =
    useState<PreviewModalTarget | null>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-page-bg text-ink">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-line bg-page-bg/95 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/"
              className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
              aria-label="Return to ApkiReturn website"
            >
              <Image
                src="/assets/aistudio/image_68071d5d.png"
                alt="ApkiReturn"
                width={136}
                height={40}
                priority
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="hidden sm:block border-l border-line pl-4">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-deep-navy">
                ApkiReturn Design Showcase
              </span>
            </div>
          </div>

          <nav
            aria-label="Design Showcase sections"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-primary-blue"
          >
            <a
              href="#home-designs"
              className="hover:text-deep-navy transition-colors"
            >
              Home Designs
            </a>
            <a
              href="#multistep-form"
              className="hover:text-deep-navy transition-colors"
            >
              Multistep Form
            </a>
            <a href="#ui-kit" className="hover:text-deep-navy transition-colors">
              UI Kit
            </a>
          </nav>

          <Link
            href="/homepage"
            className="inline-flex items-center gap-2 rounded-full bg-deep-navy px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-primary-blue transition-colors shrink-0"
          >
            <Home className="w-4 h-4 text-accent-orange" />
            <span>View Main Website</span>
          </Link>
        </div>
      </header>

      <main>
        {/* 1. HOMEPAGE DESIGNS */}
        <section
          id="home-designs"
          className="scroll-mt-20 py-12 sm:py-16 px-5 sm:px-10 max-w-[1360px] mx-auto"
        >
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
              <Sparkles className="w-3.5 h-3.5 text-accent-orange" />
              Homepage Concepts
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
              ApkiReturn Homepage Designs
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-base text-muted-ink leading-relaxed">
              Explore all four ApkiReturn homepage concepts side by side.
              Preview any layout or open the full design directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {HOMEPAGE_DESIGNS.map((design) => (
              <article
                key={design.id}
                className="flex flex-col justify-between rounded-3xl border border-line bg-white-card p-5 sm:p-6 shadow-[0_10px_30px_rgba(11,33,66,0.05)] hover:border-secondary-blue/50 hover:shadow-[0_16px_40px_rgba(18,59,112,0.10)] transition-all"
              >
                <div>
                  <ScaledIframeThumbnail
                    src={design.url}
                    title={design.name}
                  />

                  <h2 className="mt-5 text-xl font-extrabold text-deep-navy">
                    {design.name}
                  </h2>
                  <p className="mt-2 text-sm text-muted-ink leading-relaxed">
                    {design.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center gap-3">
                  {design.isInternal ? (
                    <Link
                      href={design.url}
                      className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:opacity-95 transition-opacity"
                    >
                      View Design
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={design.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:opacity-95 transition-opacity"
                    >
                      View Design
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setPreviewTarget({
                        title: design.name,
                        url: design.url,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-page-bg px-4 py-2.5 text-xs sm:text-sm font-bold text-deep-navy hover:bg-light-blue transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    Quick Preview
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 2. APKIRETURN MULTISTEP FORM */}
        <section
          id="multistep-form"
          className="scroll-mt-20 pb-14 px-5 sm:px-10 max-w-[1360px] mx-auto"
        >
          <div className="rounded-3xl bg-gradient-to-br from-deep-navy via-primary-blue to-secondary-blue p-7 sm:p-10 text-white shadow-[0_16px_44px_rgba(11,33,66,0.16)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-light-blue mb-3">
                <ClipboardList className="w-3.5 h-3.5 text-accent-orange" />
                Guided Filing Flow
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                ApkiReturn Multistep Form
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed">
                Explore the multistep enquiry and service registration
                experience.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="/api/design-resources?id=wf-itr-multi-step"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent-orange px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(241,106,58,0.35)] hover:opacity-95 transition-opacity"
              >
                View Multistep Form
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  setPreviewTarget({
                    title: 'ApkiReturn Multistep Form',
                    url: '/api/design-resources?id=wf-itr-multi-step',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Quick Preview
              </button>
            </div>
          </div>
        </section>

        {/* 3. APKIRETURN UI KIT */}
        <section
          id="ui-kit"
          className="scroll-mt-20 py-14 sm:py-20 px-5 sm:px-10 bg-white-card border-t border-line"
        >
          <div className="max-w-[1360px] mx-auto space-y-12">
            {/* UI Kit Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full bg-light-blue px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
                  Design System
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-deep-navy">
                  ApkiReturn UI Kit
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] text-muted-ink">
                  Official brand colours, Urbanist typography, buttons,
                  navigation, service cards, pricing cards, forms, icons, and
                  footer components.
                </p>
              </div>
              <Link
                href="/design-hub/ui-kit"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary-blue px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-deep-navy transition-colors shrink-0 self-start md:self-auto"
              >
                Open Full UI Kit
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 1. Brand Colours */}
            <div className="rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
              <h3 className="text-xl font-bold text-deep-navy mb-5">
                1. Brand Colours
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
                {BRAND_COLORS.map((color) => (
                  <button
                    key={color.hex}
                    type="button"
                    onClick={() => handleCopyHex(color.hex)}
                    className="group rounded-2xl border border-line bg-white-card p-2.5 text-left hover:border-secondary-blue transition-colors cursor-pointer"
                  >
                    <div
                      className="h-14 w-full rounded-xl border border-black/5"
                      style={{ backgroundColor: color.hex }}
                    />
                    <p className="mt-2 text-xs font-bold text-deep-navy truncate">
                      {color.name}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-ink">
                      {copiedHex === color.hex ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          {color.hex}
                          <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                        </>
                      )}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Urbanist Typography & 3. Buttons + Icons */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <div className="lg:col-span-7 rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-deep-navy mb-5">
                  2. Urbanist Typography
                </h3>
                <div className="space-y-4">
                  {TYPOGRAPHY_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-line bg-white-card p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-primary-blue">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-muted-ink">
                          {item.spec}
                        </span>
                      </div>
                      <p className={item.className}>{item.sample}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl border border-line bg-page-bg p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-deep-navy mb-5">
                    3. Buttons
                  </h3>
                  <div className="rounded-2xl border border-line bg-white-card p-5 space-y-4">
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        className="rounded-full bg-accent-orange px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(241,106,58,0.28)]"
                      >
                        Get Started
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-deep-navy px-5 py-2.5 text-sm font-bold text-white"
                      >
                        Talk to an Expert
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-primary-blue px-5 py-2.5 text-sm font-bold text-white"
                      >
                        Explore Services
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        className="rounded-full border border-line bg-page-bg px-5 py-2.5 text-sm font-bold text-deep-navy"
                      >
                        Secondary Outline
                      </button>
                      <button
                        type="button"
                        className="rounded-full bg-light-blue px-4 py-2 text-xs font-bold text-secondary-blue"
                      >
                        Popular Tag
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xl font-bold text-deep-navy mb-4">
                    4. Icons
                  </h3>
                  <div className="grid grid-cols-4 gap-3">
                    {UI_ICONS.map(({ label, Icon }) => (
                      <div
                        key={label}
                        className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-line bg-white-card p-3 text-center"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-light-blue text-primary-blue">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-semibold text-muted-ink">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Navigation */}
            <div className="rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
              <h3 className="text-xl font-bold text-deep-navy mb-5">
                5. Navigation
              </h3>
              <div className="overflow-hidden rounded-2xl border border-line bg-white-card shadow-sm">
                <div className="bg-deep-navy text-white text-xs px-5 py-2 flex items-center justify-between">
                  <span>
                    ITR Filing Plans from ₹899 (incl. GST) · CA-Assisted Tax
                    &amp; Business Compliance
                  </span>
                  <span className="font-semibold text-accent-orange hidden sm:inline">
                    Compare Plans →
                  </span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-4 bg-page-bg">
                  <Image
                    src="/assets/aistudio/image_68071d5d.png"
                    alt="ApkiReturn navigation logo"
                    width={120}
                    height={34}
                    className="h-8 w-auto object-contain"
                  />
                  <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-primary-blue">
                    <span>Company</span>
                    <span>Individual Services</span>
                    <span>Business Services</span>
                    <span>Resources</span>
                  </div>
                  <span className="rounded-full bg-deep-navy px-4 py-2 text-xs font-bold text-white">
                    Talk to an Expert
                  </span>
                </div>
              </div>
            </div>

            {/* 6. Service Cards & 7. Pricing Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <div className="lg:col-span-5 rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-deep-navy mb-5">
                  6. Service Cards
                </h3>
                <div className="space-y-4">
                  {DISCOVERY_SERVICES.slice(0, 2).map((service) => (
                    <div
                      key={service.slug}
                      className="rounded-2xl border border-line bg-white-card p-5 shadow-sm"
                    >
                      <span className="inline-block rounded-full bg-light-blue px-3 py-0.5 text-[11px] font-bold text-secondary-blue">
                        {service.audience}
                      </span>
                      <h4 className="mt-2.5 text-lg font-bold text-deep-navy">
                        {service.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-muted-ink leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary-blue">
                        View Checklist <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-deep-navy mb-5">
                  7. Pricing Cards
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ITR_PLANS.slice(0, 2).map((plan) => {
                    const isFeatured = plan.id === 'elite';
                    return (
                      <div
                        key={plan.id}
                        className={`rounded-2xl p-5 flex flex-col justify-between ${
                          isFeatured
                            ? 'bg-deep-navy text-white shadow-lg'
                            : 'border border-line bg-white-card text-deep-navy'
                        }`}
                      >
                        <div>
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider ${
                              isFeatured
                                ? 'text-accent-orange'
                                : 'text-secondary-blue'
                            }`}
                          >
                            {plan.name}
                          </span>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-3xl font-extrabold">
                              {plan.price}
                            </span>
                            {plan.originalPrice && (
                              <span
                                className={`text-xs line-through ${
                                  isFeatured
                                    ? 'text-white/50'
                                    : 'text-muted-ink'
                                }`}
                              >
                                {plan.originalPrice}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-1 text-xs ${
                              isFeatured ? 'text-white/75' : 'text-muted-ink'
                            }`}
                          >
                            {plan.incomeLimit}
                          </p>
                          <ul className="mt-4 space-y-1.5">
                            {plan.features.slice(0, 3).map((feat) => (
                              <li
                                key={feat}
                                className="flex items-start gap-2 text-xs"
                              >
                                <Check className="w-3.5 h-3.5 text-accent-orange shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-5">
                          <span
                            className={`block w-full rounded-full py-2 text-center text-xs font-bold ${
                              isFeatured
                                ? 'bg-accent-orange text-white'
                                : 'bg-light-blue text-primary-blue'
                            }`}
                          >
                            Select {plan.name} Plan
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 8. Forms & 9. Shadows and Gradients */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              <div className="lg:col-span-6 rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-deep-navy mb-5">
                  8. Forms
                </h3>
                <div className="rounded-2xl border border-line bg-white-card p-5 space-y-4">
                  <div className="flex items-center gap-2 rounded-full border border-line bg-page-bg px-4 py-2.5">
                    <Search className="w-4 h-4 text-muted-ink" />
                    <input
                      type="text"
                      readOnly
                      value="Search ITR Filing, GST Registration, Trademark..."
                      aria-label="Sample search input"
                      className="w-full bg-transparent text-xs text-deep-navy focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      readOnly
                      value="Full Name / Company"
                      aria-label="Sample name input"
                      className="rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-xs text-muted-ink"
                    />
                    <select
                      aria-label="Sample service select"
                      defaultValue="ITR Filing"
                      className="rounded-xl border border-line bg-page-bg px-3.5 py-2.5 text-xs font-semibold text-deep-navy"
                    >
                      <option>ITR Filing</option>
                      <option>GST Compliance</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
                <h3 className="text-xl font-bold text-deep-navy mb-5">
                  9. Shadows &amp; Gradients
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-gradient-to-br from-deep-navy via-primary-blue to-secondary-blue p-5 text-white shadow-[0_14px_36px_rgba(11,33,66,0.22)]">
                    <p className="text-xs font-bold uppercase tracking-wider text-light-blue">
                      Hero Navy Gradient
                    </p>
                    <p className="mt-1 text-xs text-white/80">
                      #0B2142 → #123B70 → #1769AA
                    </p>
                  </div>
                  <div className="rounded-2xl border border-line bg-gradient-to-b from-light-blue to-white-card p-5 shadow-[0_10px_30px_rgba(11,33,66,0.06)]">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary-blue">
                      Soft Card Elevation
                    </p>
                    <p className="mt-1 text-xs text-muted-ink">
                      #EAF3FC → #FFFFFF with 1px #DCE5F0 border
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 10. Footer */}
            <div className="rounded-3xl border border-line bg-page-bg p-6 sm:p-8">
              <h3 className="text-xl font-bold text-deep-navy mb-5">
                10. Footer
              </h3>
              <div className="rounded-3xl bg-deep-navy text-white p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
                  <div>
                    <div className="inline-block rounded-xl bg-white px-3 py-1.5">
                      <Image
                        src="/assets/aistudio/image_68071d5d.png"
                        alt="ApkiReturn footer logo"
                        width={116}
                        height={32}
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs text-white/75 max-w-md">
                      {COMPANY_INFO.legalEntity} · Income Tax, GST, Company
                      Registration &amp; Regulatory Advisory.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-white/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-accent-orange" />
                      {COMPANY_INFO.phones[0]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-accent-orange" />
                      {COMPANY_INFO.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-accent-orange" />
                      Privacy &amp; Terms
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-white/55">
                  © 2026 {COMPANY_INFO.legalEntity}. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <DesignPreviewModal
        target={previewTarget}
        onClose={() => setPreviewTarget(null)}
      />
    </div>
  );
}
