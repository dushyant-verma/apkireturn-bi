'use client';

import {
  TRUST_CREDENTIALS,
  TRUSTED_PARTNERS_MEDIA,
} from '@/lib/apkireturn-data';

export default function TrustAndPartners() {
  return (
    <>
      {/* SECTION 04 — Trust & Credibility (Clean Horizontal Editorial Grid — Zero Fabricated Stats) */}
      <section
        id="trust-credibility"
        aria-label="Trust and professional credentials"
        className="py-12 sm:py-16 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
      >
        <div className="border-t border-b border-line py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_CREDENTIALS.map((cred) => (
            <div key={cred._id} className="flex flex-col">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary-blue mb-2">
                {cred.label}
              </p>
              <h2 className="font-display text-lg font-bold text-deep-navy tracking-tight mb-1.5">
                {cred.title}
              </h2>
              <p className="text-sm text-muted-ink leading-relaxed tabular-nums">
                {cred.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 05 — Trusted Partners & Media Recognition (Lumio Marquee + Press Context) */}
      <section
        id="partners"
        aria-label="Verified media recognition and institutional background"
        className="py-12 sm:py-16 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-2">
              Verified Recognition &amp; Press
            </p>
            <h2 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] text-deep-navy">
              Featured commentary in India’s leading financial publications.
            </h2>
          </div>
          <p className="text-xs text-muted-ink max-w-sm leading-relaxed">
            Private consultancy operated by H J Tax Solutions Pvt Ltd — not
            affiliated with any Government of India department.
          </p>
        </div>

        {/* Lumio Marquee Band */}
        <div className="marquee-wrapper overflow-hidden w-full py-5 border-y border-line/70 mb-10">
          <div className="animate-ar-marquee flex gap-16 sm:gap-24 items-center">
            {[
              ...TRUSTED_PARTNERS_MEDIA,
              ...TRUSTED_PARTNERS_MEDIA,
              ...TRUSTED_PARTNERS_MEDIA,
            ].map((item, idx) => (
              <div
                key={`${item._id}-${idx}`}
                className="flex items-center gap-3 whitespace-nowrap shrink-0"
              >
                <span className="font-display text-[20px] sm:text-[22px] font-bold tracking-tight text-primary-blue/85">
                  {item.name}
                </span>
                <span className="text-xs text-muted-ink">· {item.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean 2-Row Editorial Proof Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRUSTED_PARTNERS_MEDIA.slice(0, 3).map((rec) => (
            <div
              key={rec._id}
              className="rounded-3xl bg-white-card border border-line/80 p-7 shadow-[0_6px_24px_rgba(11,33,66,0.03)]"
            >
              <p className="text-xs font-semibold text-secondary-blue mb-2">
                {rec.type}
              </p>
              <h3 className="font-display text-xl font-bold text-deep-navy tracking-tight mb-2.5">
                {rec.name}
              </h3>
              <p className="text-sm text-muted-ink leading-relaxed">
                {rec.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
