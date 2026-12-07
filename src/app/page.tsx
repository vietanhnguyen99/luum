"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PainPointsSection } from "@/components/PainPointsSection";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BlueprintSection } from "@/components/BlueprintSection";
import { HimpelComparison } from "@/components/HimpelComparison";
import { ScopePricingSection } from "@/components/ScopePricingSection";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ProjectsAndShowroom } from "@/components/ProjectsAndShowroom";
import { FaqSection } from "@/components/FaqSection";
import { LeadFormAndFooter } from "@/components/LeadFormAndFooter";
import { TrustAndCertificates } from "@/components/TrustAndCertificates";
import { LUUM_EASE } from "@/components/MotionPrimitives";
import { Locale, TRANSLATIONS } from "@/data/translations";

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("vi");
  const [pendingLocale, setPendingLocale] = useState<Locale | null>(null);
  const [localeSwitching, setLocaleSwitching] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDefaultNeed, setModalDefaultNeed] = useState(
    TRANSLATIONS.vi.leadFooter.form.needs[0]
  );
  const [selectedInlineNeed, setSelectedInlineNeed] = useState<string>("");
  const lenis = useLenis();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = TRANSLATIONS[locale].metaTitle;
  }, [locale]);

  const handleOpenModal = (defaultNeed?: string) => {
    setModalDefaultNeed(
      defaultNeed ?? TRANSLATIONS[locale].leadFooter.form.needs[0]
    );
    setModalOpen(true);
  };

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale || localeSwitching) return;

    if (!lenis || lenis.scroll <= 1) {
      setLocale(nextLocale);
      return;
    }

    setPendingLocale(nextLocale);
    setLocaleSwitching(true);
    lenis.scrollTo(0, {
      duration: 0.9,
      easing: (progress) => 1 - Math.pow(1 - progress, 4),
      onComplete: () => {
        setLocale(nextLocale);
        setPendingLocale(null);
        setLocaleSwitching(false);
      },
    });
  };

  const handleSelectHimpelPlan = (planLabel: string) => {
    setSelectedInlineNeed(planLabel);
    setModalDefaultNeed(planLabel);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      {/* 1. Minimalist Floating Header */}
      <Header
        onOpenModal={handleOpenModal}
        locale={locale}
        displayLocale={pendingLocale ?? locale}
        localeSwitching={localeSwitching}
        onLocaleChange={handleLocaleChange}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={locale}
          data-motion-reduce
          aria-busy={localeSwitching}
          inert={localeSwitching}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: LUUM_EASE }}
        >
          <main>
            {/* 2. Editorial Hero Section */}
            <HeroSection onOpenModal={handleOpenModal} locale={locale} />

            {/* 3. Empathy & Pain Points (Architectural Grid) */}
            <PainPointsSection locale={locale} />

            {/* 4. Interactive Before / After Proof */}
            <BeforeAfterSlider locale={locale} />

            {/* 5. Technical Precision — SMC Ceiling & BD1 Access Door */}
            <BlueprintSection locale={locale} />

            {/* 6. Product Comparison — HIMPEL Ventilation & Heating */}
            <HimpelComparison
              onSelectPlan={handleSelectHimpelPlan}
              locale={locale}
            />

            {/* 7. Transparent Scope & Pricing Breakdown */}
            <ScopePricingSection
              onOpenModal={handleOpenModal}
              locale={locale}
            />

            {/* 8. 5-Step Service Process (Minimalist Timeline) */}
            <ProcessTimeline locale={locale} />

            {/* 9. Case Studies & Experience Showroom */}
            <ProjectsAndShowroom
              onOpenModal={handleOpenModal}
              locale={locale}
            />

            {/* Trust & Certificates */}
            <TrustAndCertificates locale={locale} />

            {/* FAQ Accordion */}
            <FaqSection locale={locale} />
          </main>

          {/* 10. Conversion Lead Form, Footer, Modal & Mobile Sticky Bar */}
          <LeadFormAndFooter
            locale={locale}
            modalOpen={modalOpen}
            modalDefaultNeed={modalDefaultNeed}
            onCloseModal={() => setModalOpen(false)}
            onOpenModal={handleOpenModal}
            selectedInlineNeed={selectedInlineNeed}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
