'use client';

import { ArrowRight, Check, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import {
  DISCOVERY_SERVICES,
  SERVICE_PILLARS,
  type DiscoveryPillarKey,
  type DiscoveryService,
} from '@/lib/apkireturn-data';

interface ServiceDiscoverySectionProps {
  activePillar: DiscoveryPillarKey;
  onChangePillar: (pillar: DiscoveryPillarKey) => void;
  selectedService: DiscoveryService | null;
  onSelectService: (service: DiscoveryService | null) => void;
  onConsultForService: (serviceTitle: string) => void;
}

export default function ServiceDiscoverySection({
  activePillar,
  onChangePillar,
  selectedService,
  onSelectService,
  onConsultForService,
}: ServiceDiscoverySectionProps) {
  const currentMeta =
    SERVICE_PILLARS.find((p) => p.key === activePillar) || SERVICE_PILLARS[0];
  const currentServices = DISCOVERY_SERVICES.filter(
    (s) => s.pillar === activePillar
  );

  return (
    /* SECTION 07 — Vakilsearch-Inspired 4-Pillar Service Discovery (Asymmetric Editorial Composition) */
    <section
      id="service-discovery"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
            Service Discovery
          </p>
          <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-bold tracking-[-0.025em] text-deep-navy text-balance">
            Structured solutions for every stage of your financial journey.
          </h2>
        </div>

        {/* Vakilsearch 4-Category Segmented Control (START / RUN & COMPLY / PROTECT / INDIVIDUAL TAX SERVICES) */}
        <div
          role="tablist"
          aria-label="ApkiReturn service categories"
          className="flex flex-wrap gap-2"
        >
          {SERVICE_PILLARS.map((pillar) => {
            const isActive = pillar.key === activePillar;
            return (
              <button
                key={pillar.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangePillar(pillar.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-deep-navy text-white shadow-[0_8px_22px_rgba(11,33,66,0.18)]'
                    : 'bg-white text-primary-blue border border-line hover:bg-light-blue'
                }`}
              >
                {pillar.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric 12-Col Showcase: 5-Col Editorial Pillar Photo + 7-Col Hairline Service List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePillar}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left 5-Col Visual Editorial Feature Card */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[420px] rounded-[32px] overflow-hidden border border-line/60 shadow-[0_18px_46px_rgba(11,33,66,0.1)] flex flex-col justify-end p-8">
            <ResilientImage
              src={currentMeta.image}
              alt={currentMeta.imageAlt}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/95 via-deep-navy/55 to-deep-navy/15" />
            <div className="relative z-10 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-orange mb-2">
                {currentMeta.eyebrow}
              </p>
              <h3 className="font-display text-2xl sm:text-[28px] font-bold leading-tight tracking-tight mb-3">
                {currentMeta.headline}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">
                {currentMeta.summary}
              </p>
              <button
                type="button"
                onClick={() =>
                  onConsultForService(`${currentMeta.label} Services Advisory`)
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-deep-navy text-xs font-bold hover:bg-light-blue transition-colors cursor-pointer"
              >
                Talk to a {currentMeta.label} Specialist
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 7-Col Clean White Container with Hairline-Divided Service Rows */}
          <div className="lg:col-span-7 bg-white-card rounded-[32px] border border-line/80 shadow-[0_12px_36px_rgba(11,33,66,0.05)] p-6 sm:p-8 flex flex-col justify-between divide-y divide-line/70">
            {currentServices.map((service, index) => (
              <button
                key={service._id}
                type="button"
                onClick={() => onSelectService(service)}
                className={`group w-full text-left flex items-start justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue rounded-xl px-2 ${
                  index === 0 ? 'pb-6' : index === currentServices.length - 1 ? 'pt-6' : 'py-6'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs font-bold text-secondary-blue tabular-nums">
                      0{index + 1}
                    </span>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-deep-navy group-hover:text-secondary-blue transition-colors">
                      {service.title}
                    </h4>
                  </div>
                  <p className="text-sm text-muted-ink leading-relaxed pl-7">
                    {service.shortDesc}
                  </p>
                </div>

                <span className="w-10 h-10 rounded-full border border-line bg-page-bg flex items-center justify-center text-primary-blue group-hover:bg-accent-orange group-hover:border-accent-orange group-hover:text-white transition-all shrink-0 mt-1">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Service Scope & Document Checklist Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deep-navy/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => onSelectService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-scope-title"
              className="bg-white-card rounded-[32px] max-w-xl w-full max-h-[88vh] overflow-y-auto p-7 sm:p-9 shadow-2xl border border-line"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-secondary-blue mb-1">
                    ApkiReturn Advisory Scope
                  </p>
                  <h3
                    id="service-scope-title"
                    className="font-display text-2xl font-bold text-deep-navy"
                  >
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-muted-ink mt-1">
                    Ideal for: {selectedService.audience}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(null)}
                  aria-label="Close service scope"
                  className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink hover:bg-light-blue cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl bg-page-bg border border-line/80 p-5 mb-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-deep-navy mb-3">
                  Key Inclusions
                </h4>
                <ul className="space-y-2.5">
                  {selectedService.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink leading-snug"
                    >
                      <Check className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-light-blue/55 border border-line/80 p-5 mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-deep-navy mb-3 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-secondary-blue" />
                  Typical Documents Required
                </h4>
                <ul className="space-y-2">
                  {selectedService.documentsRequired.map((doc) => (
                    <li
                      key={doc}
                      className="text-xs sm:text-sm text-muted-ink leading-snug"
                    >
                      · {doc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => onSelectService(null)}
                  className="px-5 py-2.5 rounded-full border border-line text-xs font-bold text-ink hover:bg-light-blue cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    onSelectService(null);
                    onConsultForService(title);
                  }}
                  className="px-6 py-2.5 rounded-full bg-accent-orange hover:bg-[#df5b2c] text-white text-xs font-bold cursor-pointer inline-flex items-center gap-2"
                >
                  Get Started with {selectedService.title}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
