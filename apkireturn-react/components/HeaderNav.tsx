'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowRight, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '@/lib/apkireturn-data';

interface HeaderNavProps {
  onTalkToExpert: (topic?: string) => void;
  onOpenUIKit: () => void;
  onSelectServicePillar: (pillar: 'start' | 'run' | 'protect' | 'individual') => void;
}

type OpenMenuKey = 'company' | 'individual' | 'business' | 'resources' | null;

export default function HeaderNav({
  onTalkToExpert,
  onOpenUIKit,
  onSelectServicePillar,
}: HeaderNavProps) {
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<OpenMenuKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const jumpToPillar = (pillar: 'start' | 'run' | 'protect' | 'individual') => {
    setOpenMenu(null);
    setMobileOpen(false);
    onSelectServicePillar(pillar);
    const el = document.getElementById('service-discovery');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 01 — Compact Announcement Bar (non-sticky so mobile sticky budget stays minimal) */}
      {announcementVisible && (
        <div className="w-full bg-deep-navy text-white text-xs border-b border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-2.5 flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/85">
              <span className="font-semibold text-white">
                ITR Filing Plans from ₹899 (incl. GST)
              </span>
              <span aria-hidden="true" className="text-white/35 hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline text-white/75">
                CA-Assisted Tax &amp; Business Compliance by {COMPANY_INFO.legalEntity}
              </span>
              <a
                href="#itr-plans"
                className="font-semibold text-accent-orange hover:underline whitespace-nowrap"
              >
                Compare Plans →
              </a>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="text-white/60 hover:text-white transition-colors p-1 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* SECTION 02 — Seamless Light Header (#F7F9FC matching homepage canvas, zero dark pill) */}
      <header
        ref={navRef}
        className="sticky top-0 left-0 right-0 z-50 w-full bg-page-bg/95 backdrop-blur-md border-b border-line/70"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-[76px] flex items-center justify-between gap-6">
          {/* Original ApkiReturn Logo — Exact proportions preserved */}
          <a
            href="#top"
            aria-label="ApkiReturn home"
            className="flex items-center shrink-0 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue rounded-lg py-1"
          >
            <Image
              src="/assets/aistudio/image_68071d5d.png"
              alt="ApkiReturn — Expertise you can count on."
              width={142}
              height={42}
              priority
              className="h-[38px] sm:h-[42px] w-auto object-contain"
            />
          </a>

          {/* Desktop Horizontal Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7"
          >
            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('company')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) => (prev === 'company' ? null : 'company'))
                }
                aria-expanded={openMenu === 'company'}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary-blue hover:text-deep-navy transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Company
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMenu === 'company' ? 'rotate-180 text-accent-orange' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === 'company' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-[250px] z-50"
                  >
                    <div className="bg-white-card rounded-2xl border border-line/80 shadow-[0_20px_50px_rgba(11,33,66,0.1)] p-3 space-y-1">
                      <a
                        href="#trust-credibility"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          About ApkiReturn
                        </p>
                        <p className="text-xs text-muted-ink">
                          H J Tax Solutions Pvt Ltd · Jaipur
                        </p>
                      </a>
                      <a
                        href="#experts"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          Our Experts
                        </p>
                        <p className="text-xs text-muted-ink">
                          Verified CA &amp; CFP Leadership
                        </p>
                      </a>
                      <a
                        href="#security"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          Security &amp; Privacy
                        </p>
                        <p className="text-xs text-muted-ink">
                          Document confidentiality practices
                        </p>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Individual Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('individual')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === 'individual' ? null : 'individual'
                  )
                }
                aria-expanded={openMenu === 'individual'}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary-blue hover:text-deep-navy transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Individual Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMenu === 'individual'
                      ? 'rotate-180 text-accent-orange'
                      : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === 'individual' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-[310px] z-50"
                  >
                    <div className="bg-white-card rounded-2xl border border-line/80 shadow-[0_20px_50px_rgba(11,33,66,0.1)] p-3.5 space-y-1">
                      <a
                        href="#itr-plans"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          Income Tax Return Filing (ITR)
                        </p>
                        <p className="text-xs text-muted-ink">
                          Basic ₹899 · Elite ₹1,699 · Premium ₹2,299 · Ultimate ₹3,399
                        </p>
                      </a>
                      <button
                        type="button"
                        onClick={() => jumpToPillar('individual')}
                        className="w-full text-left block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors cursor-pointer"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          Salaried, Freelancers &amp; Capital Gains
                        </p>
                        <p className="text-xs text-muted-ink">
                          Form-16, Section 44ADA, F&amp;O, VDA &amp; NRI filing
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpToPillar('protect')}
                        className="w-full text-left block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors cursor-pointer"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          PAN &amp; TAN Services
                        </p>
                        <p className="text-xs text-muted-ink">
                          New applications, corrections &amp; TDS compliance
                        </p>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Business Services Mega Menu (Vakilsearch Start / Run & Comply / Protect) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('business')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === 'business' ? null : 'business'
                  )
                }
                aria-expanded={openMenu === 'business'}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary-blue hover:text-deep-navy transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Business Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMenu === 'business'
                      ? 'rotate-180 text-accent-orange'
                      : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === 'business' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px] z-50"
                  >
                    <div className="bg-white-card rounded-[28px] border border-line/80 shadow-[0_24px_60px_rgba(11,33,66,0.12)] p-7 grid grid-cols-3 gap-6">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary-blue mb-3">
                          Start
                        </p>
                        <ul className="space-y-1.5 text-[13px]">
                          {[
                            'Company Registration',
                            'Private Limited Registration',
                            'LLP Registration',
                            'MSME (Udyam) & OPC Setup',
                          ].map((item) => (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => jumpToPillar('start')}
                                className="w-full text-left py-1.5 px-2.5 -mx-2.5 rounded-lg font-medium text-ink hover:bg-page-bg hover:text-secondary-blue transition-colors cursor-pointer"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary-blue mb-3">
                          Run &amp; Comply
                        </p>
                        <ul className="space-y-1.5 text-[13px]">
                          {[
                            'GST Registration & Filing',
                            'Income Tax Filing',
                            'ROC Compliance',
                            'Accounting & TDS Returns',
                          ].map((item) => (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => jumpToPillar('run')}
                                className="w-full text-left py-1.5 px-2.5 -mx-2.5 rounded-lg font-medium text-ink hover:bg-page-bg hover:text-secondary-blue transition-colors cursor-pointer"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-secondary-blue mb-3">
                          Protect
                        </p>
                        <ul className="space-y-1.5 text-[13px]">
                          {[
                            'Trademark Registration',
                            'PAN & TAN Services',
                            'FSSAI & Import Export Code',
                            'Legal Drafting & MOUs',
                          ].map((item) => (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => jumpToPillar('protect')}
                                className="w-full text-left py-1.5 px-2.5 -mx-2.5 rounded-lg font-medium text-ink hover:bg-page-bg hover:text-secondary-blue transition-colors cursor-pointer"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="col-span-3 pt-4 border-t border-line/60 flex items-center justify-between gap-4">
                        <p className="text-xs text-muted-ink">
                          Need guidance on structuring your company or GST filings?
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            onTalkToExpert('Business Registration & Compliance');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-orange hover:text-[#df5b2c] cursor-pointer whitespace-nowrap"
                        >
                          Talk to a Business Advisor
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('resources')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === 'resources' ? null : 'resources'
                  )
                }
                aria-expanded={openMenu === 'resources'}
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-primary-blue hover:text-deep-navy transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Resources
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    openMenu === 'resources'
                      ? 'rotate-180 text-accent-orange'
                      : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openMenu === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full pt-2 w-[260px] z-50"
                  >
                    <div className="bg-white-card rounded-2xl border border-line/80 shadow-[0_20px_50px_rgba(11,33,66,0.1)] p-3 space-y-1">
                      <a
                        href="#articles"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          Articles &amp; Insights
                        </p>
                        <p className="text-xs text-muted-ink">
                          AIS, GST, ROC &amp; Section 44ADA guides
                        </p>
                      </a>
                      <a
                        href="#how-it-works"
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 hover:bg-page-bg transition-colors"
                      >
                        <p className="text-[13px] font-semibold text-deep-navy">
                          How ApkiReturn Works
                        </p>
                        <p className="text-xs text-muted-ink">
                          4-step expert filing workflow
                        </p>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenUIKit();
                        }}
                        className="w-full text-left flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 hover:bg-light-blue/70 transition-colors cursor-pointer"
                      >
                        <Layers className="w-4 h-4 text-secondary-blue shrink-0" />
                        <div>
                          <p className="text-[13px] font-semibold text-deep-navy">
                            Master UI Kit
                          </p>
                          <p className="text-xs text-muted-ink">
                            Urbanist tokens &amp; MERN specs
                          </p>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Contact Link */}
            <button
              type="button"
              onClick={() =>
                onTalkToExpert('General Tax & Compliance Consultation')
              }
              className="text-[14px] font-semibold text-primary-blue hover:text-deep-navy transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Zone: Prominent Orange Get Started CTA (#F16A3A) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                onTalkToExpert('General Tax & Compliance Consultation')
              }
              className="bg-accent-orange hover:bg-[#df5b2c] text-white rounded-full transition-all duration-200 shrink-0 flex items-center justify-center px-6 h-[42px] text-[13px] font-bold tracking-tight whitespace-nowrap cursor-pointer shadow-[0_6px_18px_rgba(241,106,58,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              className="lg:hidden w-[42px] h-[42px] rounded-full border border-line bg-white text-primary-blue flex items-center justify-center hover:bg-light-blue transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              aria-label="Mobile navigation"
              className="lg:hidden bg-white-card border-t border-line shadow-[0_20px_48px_rgba(11,33,66,0.12)] px-5 py-5"
            >
              <div className="max-w-[1440px] mx-auto flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded((p) => (p === 'business' ? null : 'business'))
                  }
                  className="flex items-center justify-between px-3 py-3 rounded-xl text-[15px] font-semibold text-primary-blue hover:bg-page-bg cursor-pointer"
                >
                  <span>Business Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded === 'business'
                        ? 'rotate-180 text-accent-orange'
                        : ''
                    }`}
                  />
                </button>
                {mobileExpanded === 'business' && (
                  <div className="pl-4 pb-2 space-y-1 border-b border-line/60">
                    <button
                      type="button"
                      onClick={() => jumpToPillar('start')}
                      className="block w-full text-left py-2 text-sm text-ink hover:text-secondary-blue cursor-pointer"
                    >
                      Start — Company, Pvt Ltd, LLP &amp; MSME
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToPillar('run')}
                      className="block w-full text-left py-2 text-sm text-ink hover:text-secondary-blue cursor-pointer"
                    >
                      Run &amp; Comply — GST, ITR &amp; ROC
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToPillar('protect')}
                      className="block w-full text-left py-2 text-sm text-ink hover:text-secondary-blue cursor-pointer"
                    >
                      Protect — Trademark, PAN/TAN &amp; Legal
                    </button>
                  </div>
                )}

                <a
                  href="#itr-plans"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-xl text-[15px] font-semibold text-primary-blue hover:bg-page-bg"
                >
                  Individual Services &amp; ITR Plans
                </a>
                <a
                  href="#how-it-works"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-xl text-[15px] font-semibold text-primary-blue hover:bg-page-bg"
                >
                  How ApkiReturn Works
                </a>
                <a
                  href="#articles"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-xl text-[15px] font-semibold text-primary-blue hover:bg-page-bg"
                >
                  Resources &amp; Articles
                </a>
                <a
                  href="#experts"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-xl text-[15px] font-semibold text-primary-blue hover:bg-page-bg"
                >
                  Company &amp; Experts
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenUIKit();
                  }}
                  className="text-left px-3 py-3 rounded-xl text-[15px] font-semibold text-secondary-blue hover:bg-light-blue/60 cursor-pointer"
                >
                  Open Master UI Kit
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
