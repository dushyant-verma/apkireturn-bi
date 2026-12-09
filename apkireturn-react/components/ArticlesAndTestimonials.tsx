'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Lock,
  FileCheck2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import {
  ARTICLES_COLLECTION,
  SECURITY_SAFEGUARDS,
  TESTIMONIALS_COLLECTION,
  type ArticleDocument,
} from '@/lib/apkireturn-data';

type ArticleFilter =
  | 'All'
  | 'Income Tax'
  | 'GST'
  | 'Corporate Compliance'
  | 'Freelancers';

const ARTICLE_FILTERS: ArticleFilter[] = [
  'All',
  'Income Tax',
  'GST',
  'Corporate Compliance',
  'Freelancers',
];

const SECURITY_ICONS = [ShieldCheck, Lock, FileCheck2];

export default function ArticlesAndTestimonials() {
  const [articleFilter, setArticleFilter] = useState<ArticleFilter>('All');
  const [activeArticle, setActiveArticle] = useState<ArticleDocument | null>(
    null
  );
  const [quoteIdx, setQuoteIdx] = useState(0);

  const filteredArticles =
    articleFilter === 'All'
      ? ARTICLES_COLLECTION
      : ARTICLES_COLLECTION.filter((a) => a.category === articleFilter);

  const currentQuote = TESTIMONIALS_COLLECTION[quoteIdx];

  const handlePrevQuote = () => {
    setQuoteIdx((prev) =>
      prev === 0 ? TESTIMONIALS_COLLECTION.length - 1 : prev - 1
    );
  };

  const handleNextQuote = () => {
    setQuoteIdx((prev) =>
      prev === TESTIMONIALS_COLLECTION.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      {/* SECTION 11 — Latest Articles & Insights (Lumio Rounded-36 Editorial Cards + Filter + Reader Modal) */}
      <section
        id="articles"
        className="py-20 sm:py-28 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-3">
              Latest Articles &amp; Insights
            </p>
            <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.12] font-bold tracking-[-0.025em] text-deep-navy text-balance">
              Practical tax, GST, and corporate compliance guides.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {ARTICLE_FILTERS.map((cat) => {
              const active = articleFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArticleFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-deep-navy text-white'
                      : 'bg-white text-primary-blue border border-line hover:bg-light-blue'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article._id}
              className="group bg-white-card rounded-[32px] border border-line/80 overflow-hidden shadow-[0_10px_30px_rgba(11,33,66,0.04)] hover:shadow-[0_20px_48px_rgba(11,33,66,0.1)] hover:border-secondary-blue/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-[196px] overflow-hidden bg-light-blue">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 pb-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-secondary-blue mb-2">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="font-display text-lg font-bold text-deep-navy leading-snug mb-2.5 group-hover:text-secondary-blue transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-muted-ink leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-blue group-hover:text-accent-orange transition-colors cursor-pointer"
                >
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 12 — Testimonials & Practice Voices (Lumio Centered Editorial Quote Showcase) */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg">
        <div className="bg-white-card rounded-[36px] sm:rounded-[44px] border border-line/80 shadow-[0_18px_50px_rgba(11,33,66,0.06)] px-6 sm:px-12 lg:px-20 py-14 sm:py-20 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary-blue mb-6">
            Client Trust &amp; Leadership Ethos
          </p>

          <div className="max-w-3xl mx-auto min-h-[210px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <p className="text-xs font-semibold text-accent-orange mb-4">
                  {currentQuote.context}
                </p>
                <blockquote className="font-display text-2xl sm:text-[32px] leading-[1.3] font-bold tracking-[-0.02em] text-deep-navy text-balance mb-8">
                  &ldquo;{currentQuote.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="text-sm font-bold text-deep-navy">
                    {currentQuote.attribution}
                  </p>
                  <p className="text-xs text-muted-ink mt-0.5">
                    {currentQuote.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            <button
              type="button"
              onClick={handlePrevQuote}
              aria-label="Previous note"
              className="w-10 h-10 rounded-full border border-line bg-page-bg text-deep-navy flex items-center justify-center hover:bg-light-blue transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-muted-ink tabular-nums px-2">
              0{quoteIdx + 1} / 0{TESTIMONIALS_COLLECTION.length}
            </span>
            <button
              type="button"
              onClick={handleNextQuote}
              aria-label="Next note"
              className="w-10 h-10 rounded-full border border-line bg-page-bg text-deep-navy flex items-center justify-center hover:bg-light-blue transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 13 — Security & Data Privacy (Selective Deep Navy -> Primary Blue Architectural Band) */}
      <section
        id="security"
        className="py-12 sm:py-16 px-5 sm:px-10 max-w-[1440px] mx-auto bg-page-bg"
      >
        <div className="rounded-[36px] sm:rounded-[44px] bg-gradient-to-br from-deep-navy via-primary-blue to-[#144a7e] text-white p-8 sm:p-14 lg:p-16 shadow-[0_24px_60px_rgba(11,33,66,0.2)]">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-orange mb-3">
              Security &amp; Data Privacy
            </p>
            <h2 className="font-display text-[30px] sm:text-[40px] leading-[1.12] font-bold tracking-[-0.025em] text-white text-balance mb-4">
              Financial confidentiality treated with Chartered Accountant discipline.
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Every PAN card, Form-16, AIS/TIS statement, and corporate KYC record
              shared with ApkiReturn is used strictly to fulfill your requested
              statutory filing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECURITY_SAFEGUARDS.map((item, idx) => {
              const Icon = SECURITY_ICONS[idx % SECURITY_ICONS.length];
              return (
                <div
                  key={item._id}
                  className="rounded-[24px] bg-white/8 border border-white/15 p-7"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/12 text-accent-orange flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deep-navy/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-modal-title"
              className="bg-white-card rounded-[32px] max-w-2xl w-full max-h-[88vh] overflow-y-auto p-7 sm:p-10 shadow-2xl border border-line"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-secondary-blue mb-1.5">
                    {activeArticle.category} · {activeArticle.readTime}
                  </p>
                  <h3
                    id="article-modal-title"
                    className="font-display text-2xl sm:text-[26px] font-bold text-deep-navy leading-snug"
                  >
                    {activeArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-ink hover:bg-light-blue cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-ink/85 leading-relaxed mb-7">
                {activeArticle.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-line flex items-center justify-between gap-4">
                <p className="text-xs text-muted-ink">
                  Published by ApkiReturn Advisory Desk (H J Tax Solutions Pvt Ltd)
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2 rounded-full bg-deep-navy text-white text-xs font-bold hover:bg-primary-blue cursor-pointer"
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
