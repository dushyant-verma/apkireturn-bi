'use client';

import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { ITR_PLANS, type ITRPlan } from '@/lib/apkireturn-data';

interface ITRPricingSectionProps {
  onSelectPlan: (planLabel: string) => void;
}

type IncomeProfile = 'salary' | 'capitalGains' | 'businessFno' | 'foreign';

const PROFILE_OPTIONS: { id: IncomeProfile; label: string }[] = [
  { id: 'salary', label: 'Salary & Interest' },
  { id: 'capitalGains', label: 'Stocks / Mutual Funds / Property' },
  { id: 'businessFno', label: 'Business, Freelance, F&O or Crypto' },
  { id: 'foreign', label: 'Foreign Income / Global Assets' },
];

export default function ITRPricingSection({
  onSelectPlan,
}: ITRPricingSectionProps) {
  const [selectedProfile, setSelectedProfile] =
    useState<IncomeProfile>('capitalGains');

  const recommendedPlanId: ITRPlan['id'] =
    selectedProfile === 'salary'
      ? 'basic'
      : selectedProfile === 'capitalGains'
        ? 'elite'
        : selectedProfile === 'businessFno'
          ? 'premium'
          : 'ultimate';

  return (
    <section
      id="itr-plans"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
          ITR Filing Plans
        </p>
        <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-bold tracking-[-0.025em] text-deep-navy mb-4 text-balance">
          Transparent ITR filing tailored to your income sources.
        </h2>
        <p className="text-[15px] sm:text-[16px] text-muted-ink leading-relaxed">
          All four ApkiReturn plans include GST and structured review by our tax
          professionals. Select your income profile below to highlight the right
          tier.
        </p>
      </div>

      {/* Interactive Income Profile Recommender */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 sm:mb-14">
        {PROFILE_OPTIONS.map((opt) => {
          const active = selectedProfile === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedProfile(opt.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-primary-blue text-white shadow-sm'
                  : 'bg-white text-ink border border-line hover:bg-light-blue'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* 4 Official ITR Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {ITR_PLANS.map((plan) => {
          const isRecommended = plan.id === recommendedPlanId;
          return (
            <div
              key={plan._id}
              className={`rounded-[32px] p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                isRecommended
                  ? 'bg-gradient-to-b from-deep-navy to-primary-blue text-white shadow-[0_24px_54px_rgba(11,33,66,0.22)] border border-secondary-blue/40'
                  : 'bg-white-card text-ink border border-line/80 shadow-[0_8px_28px_rgba(11,33,66,0.04)] hover:border-secondary-blue/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3
                    className={`font-display text-2xl font-extrabold tracking-tight ${
                      isRecommended ? 'text-white' : 'text-deep-navy'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {isRecommended && (
                    <span className="text-[11px] font-semibold text-accent-orange whitespace-nowrap">
                      Matched Tier
                    </span>
                  )}
                </div>

                <p
                  className={`text-xs leading-relaxed mb-6 min-h-[36px] ${
                    isRecommended ? 'text-white/75' : 'text-muted-ink'
                  }`}
                >
                  {plan.tagline}
                </p>

                {/* Tabular INR Pricing */}
                <div className="mb-6 pb-6 border-b border-current/12">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`font-display text-[38px] font-bold tracking-[-0.03em] tabular-nums leading-none ${
                        isRecommended ? 'text-white' : 'text-deep-navy'
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span
                        className={`text-sm line-through tabular-nums ${
                          isRecommended ? 'text-white/45' : 'text-muted-light'
                        }`}
                      >
                        {plan.originalPrice}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs mt-2 ${
                      isRecommended ? 'text-light-blue/80' : 'text-muted-ink'
                    }`}
                  >
                    {plan.taxNote} · {plan.incomeLimit}
                  </p>
                </div>

                {/* Eligibility Summary */}
                <div className="mb-5">
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                      isRecommended ? 'text-light-blue/75' : 'text-secondary-blue'
                    }`}
                  >
                    Income Sources
                  </p>
                  <p
                    className={`text-xs font-medium leading-relaxed ${
                      isRecommended ? 'text-white/90' : 'text-ink'
                    }`}
                  >
                    {plan.incomeSources}
                  </p>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                        isRecommended ? 'text-white/85' : 'text-muted-ink'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isRecommended
                            ? 'text-accent-orange'
                            : 'text-secondary-blue'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectPlan(`ITR ${plan.name} Plan (${plan.price} incl. GST)`)
                }
                className={`w-full h-[44px] rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isRecommended
                    ? 'bg-accent-orange text-white hover:bg-[#df5b2c] shadow-md'
                    : 'bg-deep-navy text-white hover:bg-primary-blue'
                }`}
              >
                Choose {plan.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-muted-ink mt-8">
        Listed rates reflect current ApkiReturn promotional pricing inclusive of
        GST. Complex multi-entity audits or notice representations are scoped
        transparently prior to engagement.
      </p>
    </section>
  );
}
