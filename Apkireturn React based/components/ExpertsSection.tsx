'use client';

import { ArrowRight, Award, Phone } from 'lucide-react';
import ResilientImage from './ResilientImage';
import {
  APKIRETURN_IMAGES,
  COMPANY_INFO,
  VERIFIED_EXPERTS,
} from '@/lib/apkireturn-data';

interface ExpertsSectionProps {
  onConsultExpert: (topic?: string) => void;
}

export default function ExpertsSection({
  onConsultExpert,
}: ExpertsSectionProps) {
  return (
    /* SECTION 10 — Professional Expert Assistance (Verified CA & CFP Leadership — Zero Fabricated Profiles) */
    <section
      id="experts"
      className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-14">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
            Professional Expert Assistance
          </p>
          <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-bold tracking-[-0.025em] text-deep-navy text-balance">
            Guided by qualified Chartered Accountants and financial advisors.
          </h2>
        </div>
        <div className="lg:col-span-5 flex lg:justify-end">
          <button
            type="button"
            onClick={() => onConsultExpert('Direct CA & Tax Advisory Session')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-deep-navy hover:bg-primary-blue text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shadow-[0_10px_24px_rgba(11,33,66,0.16)]"
          >
            Schedule an Expert Call
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Editorial 12-Column Composition: Advisory Desk Banner + 3 Verified Leadership Profiles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Left 4 Columns: Architectural Advisory Desk Photograph & Direct Helpline */}
        <div className="lg:col-span-4 relative min-h-[340px] rounded-[32px] overflow-hidden border border-line/70 shadow-[0_18px_46px_rgba(11,33,66,0.1)] flex flex-col justify-end p-7 sm:p-8">
          <ResilientImage
            src={APKIRETURN_IMAGES.advisoryTeam}
            alt="ApkiReturn professional tax and corporate advisory conference desk"
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/95 via-deep-navy/55 to-deep-navy/15" />
          <div className="relative z-10 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-orange mb-2">
              {COMPANY_INFO.legalEntity}
            </p>
            <h3 className="font-display text-2xl font-bold leading-snug mb-2">
              Jaipur Advisory Practice
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-5">
              Serving salaried individuals, NRIs, creators, startups, and MSMEs
              across India with direct qualified review.
            </p>
            <div className="pt-4 border-t border-white/15 flex items-center gap-2.5 text-xs font-mono text-white/90 tabular-nums">
              <Phone className="w-3.5 h-3.5 text-accent-orange shrink-0" />
              <span>{COMPANY_INFO.phones[0]}</span>
            </div>
          </div>
        </div>

        {/* Right 8 Columns: 3 Verified Leadership Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {VERIFIED_EXPERTS.map((expert) => (
            <article
              key={expert._id}
              className="bg-white-card rounded-[28px] border border-line/80 p-7 shadow-[0_8px_28px_rgba(11,33,66,0.04)] hover:border-secondary-blue/50 hover:shadow-[0_16px_36px_rgba(11,33,66,0.08)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-light-blue text-primary-blue flex items-center justify-center mb-5">
                  <Award className="w-5 h-5" />
                </div>

                <p className="text-[11px] font-bold uppercase tracking-wider text-secondary-blue mb-1.5">
                  {expert.credentials}
                </p>
                <h3 className="font-display text-xl font-bold text-deep-navy leading-snug mb-1">
                  {expert.name}
                </h3>
                <p className="text-xs font-semibold text-accent-orange mb-4">
                  {expert.role}
                </p>
                <p className="text-xs sm:text-[13px] text-muted-ink leading-relaxed mb-5">
                  {expert.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-line/70">
                <p className="text-[11px] font-bold uppercase tracking-wider text-deep-navy mb-2">
                  Focus Areas
                </p>
                <p className="text-xs text-muted-ink leading-relaxed mb-4">
                  {expert.specialties.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onConsultExpert(`Consultation with ${expert.name}'s Desk`)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-blue hover:text-accent-orange transition-colors cursor-pointer"
                >
                  Request Consultation
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
