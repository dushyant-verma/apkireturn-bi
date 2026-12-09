'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  BadgeIndianRupee,
  Lock,
  Layers,
  Check,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import { APKIRETURN_IMAGES, WHY_BENEFITS } from '@/lib/apkireturn-data';

const BENEFIT_ICONS = {
  expert: ShieldCheck,
  pricing: BadgeIndianRupee,
  security: Lock,
  compliance: Layers,
} as const;

export default function WhyApkiReturnSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeBenefit = WHY_BENEFITS[activeIdx];
  const ActiveIcon = BENEFIT_ICONS[activeBenefit.key];

  return (
    /* SECTION 06 — Why ApkiReturn (Lumio Brand OS 2-Column Split Composition) */
    <section
      id="why-apkireturn"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left 6 Columns: Lumio Framed Showcase in Subtle Light Blue Gradient */}
        <div className="lg:col-span-6 bg-gradient-to-br from-light-blue to-[#DDEBF9] rounded-[32px] lg:rounded-[40px] p-5 sm:p-8 border border-line/80 shadow-sm flex flex-col justify-between gap-6">
          <div className="relative w-full h-[220px] sm:h-[260px] rounded-[24px] overflow-hidden border border-white/70 shadow-md">
            <ResilientImage
              src={APKIRETURN_IMAGES.advisoryTeam}
              alt="ApkiReturn Chartered Accountants reviewing financial tax schedules"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/35 via-transparent to-transparent pointer-events-none" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBenefit._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="bg-white-card rounded-2xl p-6 border border-line/60 shadow-[0_16px_40px_rgba(11,33,66,0.08)]"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-deep-navy">
                    {activeBenefit.panelTitle}
                  </h3>
                  <p className="text-xs text-muted-ink">
                    {activeBenefit.panelSubtitle}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-light-blue flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-5 h-5 text-primary-blue" />
                </div>
              </div>

              <div className="space-y-3">
                {activeBenefit.highlights.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start gap-3 p-3 rounded-xl bg-page-bg border border-line/50"
                  >
                    <Check className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-deep-navy leading-snug">
                        {row.label}
                      </p>
                      <p className="text-xs text-muted-ink leading-snug mt-0.5 tabular-nums">
                        {row.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right 6 Columns: 4 Interactive Benefits with Lumio Animated Vertical Indicator */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
            Why ApkiReturn
          </p>
          <h2 className="font-display text-[30px] sm:text-[38px] leading-[1.14] font-bold tracking-[-0.025em] text-deep-navy text-balance mb-10">
            Professional rigor built for Indian tax and corporate regulations.
          </h2>

          <div className="relative pl-7 sm:pl-8 space-y-8">
            <div
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[2px] bg-line"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-0 w-[3px] bg-gradient-to-b from-accent-orange to-secondary-blue rounded-full"
              animate={{
                top: `${(activeIdx / WHY_BENEFITS.length) * 100}%`,
                height: `${100 / WHY_BENEFITS.length}%`,
              }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            />

            {WHY_BENEFITS.map((item, idx) => {
              const IconComp = BENEFIT_ICONS[item.key];
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`block w-full text-left transition-opacity duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy rounded-xl ${
                    isActive ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <IconComp
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-accent-orange' : 'text-secondary-blue'
                      }`}
                    />
                    <h3 className="font-display text-xl font-bold text-deep-navy">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-muted-ink leading-relaxed">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
