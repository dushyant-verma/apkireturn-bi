'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '@/lib/apkireturn-data';

interface HowItWorksSectionProps {
  onStartProcess: (topic?: string) => void;
}

export default function HowItWorksSection({
  onStartProcess,
}: HowItWorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = HOW_IT_WORKS_STEPS[activeIndex] || HOW_IT_WORKS_STEPS[0];

  return (
    /* SECTION 08 — How It Works (Reversed Lumio 2-Column Interactive Vertical Track + Deliverable Stage Panel) */
    <section
      id="how-it-works"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="max-w-2xl mb-12 sm:mb-16">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
          How It Works
        </p>
        <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-bold tracking-[-0.025em] text-deep-navy text-balance">
          Four disciplined steps from inquiry to statutory completion.
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left 6 Columns: Lumio Interactive 4-Step Vertical Track */}
        <div className="lg:col-span-6 flex flex-col">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step._id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative text-left pl-7 pr-4 py-6 border-b border-line/70 last:border-b-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-blue rounded-r-2xl ${
                  isActive ? 'bg-white-card/80' : 'hover:bg-white-card/45'
                }`}
              >
                {/* Lumio Vertical Track */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-line/70 rounded-full overflow-hidden">
                  {isActive && (
                    <motion.div
                      layoutId="how-it-works-active-track"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="w-full h-full bg-gradient-to-b from-secondary-blue to-accent-orange"
                    />
                  )}
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-xs font-extrabold tracking-wider tabular-nums ${
                      isActive ? 'text-accent-orange' : 'text-secondary-blue'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3
                    className={`font-display text-xl sm:text-[22px] font-bold tracking-tight transition-colors ${
                      isActive
                        ? 'text-deep-navy'
                        : 'text-ink/70 group-hover:text-deep-navy'
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>
                <p
                  className={`text-sm leading-relaxed pl-7 transition-colors ${
                    isActive ? 'text-muted-ink' : 'text-muted-ink/75'
                  }`}
                >
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right 6 Columns: Tactile Stage Deliverable Card (Lumio Rounded-36 Architectural Panel) */}
        <div className="lg:col-span-6">
          <div className="rounded-[36px] bg-gradient-to-br from-deep-navy via-primary-blue to-[#144c82] text-white p-8 sm:p-11 shadow-[0_24px_60px_rgba(11,33,66,0.2)] border border-white/10 min-h-[420px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/15 mb-7">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-display text-base font-extrabold text-accent-orange tabular-nums">
                      {currentStep.number}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-light-blue/75">
                        Stage Deliverable
                      </p>
                      <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {currentStep.deliverableTitle}
                      </h4>
                    </div>
                  </div>
                  <ClipboardCheck className="w-6 h-6 text-light-blue/70 shrink-0 hidden sm:block" />
                </div>

                <p className="text-[15px] sm:text-base text-white/85 leading-relaxed mb-7">
                  {currentStep.deliverableDetail}
                </p>

                <div className="rounded-2xl bg-white/10 border border-white/15 p-5 mb-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent-orange mb-1.5">
                    Quality Checkpoint
                  </p>
                  <p className="text-sm font-medium text-white flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                    <span>{currentStep.checkpoint}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/15">
              <div className="flex items-center gap-2">
                {HOW_IT_WORKS_STEPS.map((s, idx) => (
                  <button
                    key={s._id}
                    type="button"
                    aria-label={`View step ${s.number}: ${s.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 bg-accent-orange'
                        : 'w-2 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  onStartProcess(`Start Filing — ${currentStep.title}`)
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-orange hover:bg-[#df5b2c] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_24px_rgba(241,106,58,0.3)]"
              >
                Get Started Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
