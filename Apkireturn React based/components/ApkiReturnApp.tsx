'use client';

import { useState, useCallback } from 'react';
import { Layers, LayoutTemplate } from 'lucide-react';
import HeaderNav from './HeaderNav';
import HeroSection from './HeroSection';
import TrustAndPartners from './TrustAndPartners';
import WhyApkiReturnSection from './WhyApkiReturnSection';
import ServiceDiscoverySection from './ServiceDiscoverySection';
import HowItWorksSection from './HowItWorksSection';
import ITRPricingSection from './ITRPricingSection';
import ExpertsSection from './ExpertsSection';
import ArticlesAndTestimonials from './ArticlesAndTestimonials';
import FooterAndModals from './FooterAndModals';
import MasterUIKitView from './MasterUIKitView';
import type {
  DiscoveryPillarKey,
  DiscoveryService,
} from '@/lib/apkireturn-data';

type DeliverableView = 'homepage' | 'uikit';

export default function ApkiReturnApp() {
  const [activeDeliverable, setActiveDeliverable] =
    useState<DeliverableView>('homepage');
  const [activePillar, setActivePillar] = useState<DiscoveryPillarKey>('start');
  const [selectedService, setSelectedService] =
    useState<DiscoveryService | null>(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState(
    'General Tax & Compliance Consultation'
  );

  const handleOpenConsult = useCallback((topic?: string) => {
    setConsultTopic(topic || 'General Tax & Compliance Consultation');
    setConsultOpen(true);
  }, []);

  const handleSwitchDeliverable = useCallback((view: DeliverableView) => {
    setActiveDeliverable(view);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleHeroSelectService = useCallback((service: DiscoveryService) => {
    setActivePillar(service.pillar);
    setSelectedService(service);
  }, []);

  return (
    <div className="min-h-screen bg-page-bg text-ink">
      {activeDeliverable === 'uikit' ? (
        <MasterUIKitView
          onBackToHomepage={() => handleSwitchDeliverable('homepage')}
          onOpenConsult={handleOpenConsult}
        />
      ) : (
        <>
          {/* SECTIONS 01 & 02 — Announcement Bar & Seamless Light Header */}
          <HeaderNav
            onTalkToExpert={handleOpenConsult}
            onOpenUIKit={() => handleSwitchDeliverable('uikit')}
            onSelectServicePillar={setActivePillar}
          />

          <main>
            {/* SECTION 03 — Search-Based Service Discovery Hero */}
            <HeroSection
              onTalkToExpert={handleOpenConsult}
              onSelectService={handleHeroSelectService}
            />

            {/* SECTIONS 04 & 05 — Trust & Credibility Band + Trusted Partners & Media */}
            <TrustAndPartners />

            {/* SECTION 06 — Why ApkiReturn (Lumio Split with Animated Vertical Track) */}
            <WhyApkiReturnSection />

            {/* SECTION 07 — 4-Pillar Service Discovery (Start / Run & Comply / Protect / Individual Tax) */}
            <ServiceDiscoverySection
              activePillar={activePillar}
              onChangePillar={setActivePillar}
              selectedService={selectedService}
              onSelectService={setSelectedService}
              onConsultForService={handleOpenConsult}
            />

            {/* SECTION 08 — How It Works (4-Step Process Showcase) */}
            <HowItWorksSection onStartProcess={handleOpenConsult} />

            {/* SECTION 09 — ITR Pricing Plans (Basic, Elite, Premium, Ultimate) */}
            <ITRPricingSection onSelectPlan={handleOpenConsult} />

            {/* SECTION 10 — Professional Expert Assistance (Verified CA & CFP Leadership) */}
            <ExpertsSection onConsultExpert={handleOpenConsult} />

            {/* SECTIONS 11, 12 & 13 — Articles, Testimonials & Security/Privacy */}
            <ArticlesAndTestimonials />
          </main>
        </>
      )}

      {/* SECTIONS 14 & 15 — Final CTA, Lumio-Style Deep Navy Footer & Modals */}
      <FooterAndModals
        consultOpen={consultOpen}
        consultTopic={consultTopic}
        onConsultTopicChange={setConsultTopic}
        onOpenConsult={handleOpenConsult}
        onCloseConsult={() => setConsultOpen(false)}
        onOpenUIKit={() => handleSwitchDeliverable('uikit')}
        modalsOnly={activeDeliverable === 'uikit'}
      />

      {/* Subtle Bottom-Right Deliverable Switcher: 01 Homepage | 02 Master UI Kit */}
      <div
        role="group"
        aria-label="Switch ApkiReturn Deliverable"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full bg-white-card/95 backdrop-blur-md p-1 border border-line shadow-[0_12px_32px_rgba(11,33,66,0.16)]"
      >
        <button
          type="button"
          onClick={() => handleSwitchDeliverable('homepage')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            activeDeliverable === 'homepage'
              ? 'bg-deep-navy text-white'
              : 'text-primary-blue hover:bg-light-blue'
          }`}
        >
          <LayoutTemplate className="w-3.5 h-3.5" />
          01 Homepage
        </button>
        <button
          type="button"
          onClick={() => handleSwitchDeliverable('uikit')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            activeDeliverable === 'uikit'
              ? 'bg-deep-navy text-white'
              : 'text-primary-blue hover:bg-light-blue'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          02 Master UI Kit
        </button>
      </div>
    </div>
  );
}
