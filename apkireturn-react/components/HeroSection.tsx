'use client';

import { useState, useMemo } from 'react';
import { Search, ArrowRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import {
  APKIRETURN_IMAGES,
  DISCOVERY_SERVICES,
  ITR_PLANS,
  type DiscoveryService,
} from '@/lib/apkireturn-data';

interface HeroSectionProps {
  onTalkToExpert: (topic?: string) => void;
  onSelectService: (service: DiscoveryService) => void;
}

const POPULAR_QUERIES = [
  'ITR Filing',
  'GST Registration',
  'Private Limited',
  'Trademark',
  'ROC Compliance',
];

export default function HeroSection({
  onTalkToExpert,
  onSelectService,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matchedServices = DISCOVERY_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.scope.some((item) => item.toLowerCase().includes(q))
    ).slice(0, 5);

    const matchedPlans = ITR_PLANS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.incomeSources.toLowerCase().includes(q) ||
        'itr'.includes(q) ||
        'income tax'.includes(q)
    ).slice(0, 2);

    return { matchedServices, matchedPlans };
  }, [query]);

  const hasResults =
    !Array.isArray(searchResults) &&
    (searchResults.matchedServices.length > 0 ||
      searchResults.matchedPlans.length > 0);

  return (
    /* SECTION 03 — Conversion-Focused Service Discovery Hero (Vakilsearch IA + Lumio Visual Polish) */
    <section
      id="top"
      className="pt-10 sm:pt-14 lg:pt-20 pb-16 sm:pb-24 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left 7 Columns: Editorial Headline, Live Service Search & Dual CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-4"
          >
            CA-Led Tax, Registration &amp; Compliance Platform
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[38px] sm:text-[52px] xl:text-[64px] leading-[1.06] tracking-[-0.035em] font-extrabold text-deep-navy text-balance mb-6"
          >
            Financial Clarity. Business Confidence. All in One Place.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="text-[16px] sm:text-[18px] leading-[1.6] text-muted-ink max-w-2xl mb-8"
          >
            From income tax filing to business registrations and compliance,
            ApkiReturn makes every financial and regulatory step simpler with
            expert assistance.
          </motion.p>

          {/* Prominent Service Search Bar (Vakilsearch discovery pattern, Lumio crisp white container) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative max-w-2xl mb-5 z-20"
          >
            <div
              className={`flex items-center gap-3 bg-white-card rounded-full pl-5 pr-2 py-2 border transition-all duration-200 shadow-[0_12px_34px_rgba(11,33,66,0.07)] ${
                searchFocused
                  ? 'border-secondary-blue ring-4 ring-light-blue'
                  : 'border-line'
              }`}
            >
              <Search className="w-5 h-5 text-secondary-blue shrink-0" />
              <label htmlFor="hero-service-search" className="sr-only">
                Search tax and business compliance services
              </label>
              <input
                id="hero-service-search"
                type="text"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ITR filing, GST registration, Pvt Ltd, Trademark..."
                className="w-full bg-transparent text-[15px] text-ink placeholder:text-muted-light focus:outline-none py-1.5"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="p-1.5 text-muted-ink hover:text-deep-navy cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <a
                href="#service-discovery"
                className="bg-deep-navy hover:bg-primary-blue text-white rounded-full px-5 h-[42px] inline-flex items-center justify-center text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </a>
            </div>

            {/* Instant Search Results Dropdown */}
            {searchFocused && query.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white-card rounded-3xl border border-line shadow-[0_24px_56px_rgba(11,33,66,0.14)] p-4 z-30">
                {hasResults && !Array.isArray(searchResults) ? (
                  <div className="space-y-2">
                    {searchResults.matchedServices.map((svc) => (
                      <button
                        key={svc._id}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onSelectService(svc);
                          setSearchFocused(false);
                        }}
                        className="w-full text-left flex items-center justify-between gap-4 p-3 rounded-2xl hover:bg-page-bg transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-bold text-deep-navy">
                            {svc.title}
                          </p>
                          <p className="text-xs text-muted-ink line-clamp-1">
                            {svc.shortDesc}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-secondary-blue shrink-0" />
                      </button>
                    ))}
                    {searchResults.matchedPlans.map((plan) => (
                      <a
                        key={plan._id}
                        href="#itr-plans"
                        onMouseDown={() => setSearchFocused(false)}
                        className="w-full flex items-center justify-between gap-4 p-3 rounded-2xl bg-light-blue/50 hover:bg-light-blue transition-colors"
                      >
                        <div>
                          <p className="text-sm font-bold text-deep-navy">
                            ITR {plan.name} Plan —{' '}
                            <span className="tabular-nums">{plan.price}</span>{' '}
                            ({plan.taxNote})
                          </p>
                          <p className="text-xs text-muted-ink">
                            {plan.incomeLimit} · {plan.incomeSources}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-accent-orange shrink-0" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 flex items-center justify-between gap-4">
                    <p className="text-sm text-muted-ink">
                      Need custom compliance assistance for &ldquo;{query}&rdquo;?
                    </p>
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        onTalkToExpert(query);
                      }}
                      className="text-xs font-bold text-accent-orange hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Ask an Expert →
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>

          {/* Clean Quick-Filter Search Suggestions */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-muted-ink mb-9">
            <span className="font-semibold text-ink">Popular:</span>
            {POPULAR_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  setSearchFocused(true);
                }}
                className="px-3 py-1.5 rounded-full bg-white border border-line text-primary-blue font-medium hover:bg-light-blue hover:border-secondary-blue/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Primary & Secondary Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#service-discovery"
              className="bg-deep-navy hover:bg-primary-blue text-white rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2 px-7 h-[48px] text-sm font-bold tracking-tight whitespace-nowrap shadow-[0_12px_28px_rgba(11,33,66,0.18)]"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() =>
                onTalkToExpert('General Tax & Compliance Consultation')
              }
              className="bg-white border border-deep-navy/25 text-deep-navy hover:bg-light-blue hover:border-secondary-blue rounded-full transition-all duration-200 inline-flex items-center justify-center px-7 h-[48px] text-sm font-bold tracking-tight whitespace-nowrap cursor-pointer"
            >
              Talk to an Expert
            </button>
          </div>
        </div>

        {/* Right 5 Columns: Crisp Architectural Financial Advisory Photography (Zero Floating Fake Dashboards) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative w-full h-[320px] sm:h-[440px] lg:h-full lg:min-h-[540px] rounded-[32px] sm:rounded-[40px] overflow-hidden bg-light-blue border border-line/70 shadow-[0_24px_60px_rgba(11,33,66,0.12)]">
            <ResilientImage
              src={APKIRETURN_IMAGES.heroArchitecture}
              alt="Sunlit modern financial advisory boardroom representing ApkiReturn"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
