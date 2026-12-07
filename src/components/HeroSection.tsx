"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { LUUM_EASE, MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  onOpenModal: (defaultNeed?: string) => void;
  locale: Locale;
}

export function HeroSection({ onOpenModal, locale }: HeroSectionProps) {
  const videoRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const t = TRANSLATIONS[locale].hero;
  const defaultSurveyNeed = TRANSLATIONS[locale].leadFooter.form.needs[0];

  const { scrollYProgress } = useScroll({
    target: videoRef,
    offset: ["start end", "end start"],
  });
  const videoParallax = useSpring(
    useTransform(scrollYProgress, [0, 1], [16, -16]),
    { stiffness: 90, damping: 24, mass: 0.35 }
  );
  const comparisonTarget = "#before-after-section";

  const scrollToComparison = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    event.stopPropagation();
    window.history.replaceState(null, "", comparisonTarget);

    if (lenis) {
      lenis.scrollTo(comparisonTarget, {
        offset: -64,
        duration: 1.3,
      });
      return;
    }

    document.querySelector<HTMLElement>(comparisonTarget)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="top"
      className="relative px-5 pt-28 pb-14 sm:px-8 sm:pt-36 sm:pb-16 lg:px-10 lg:pt-36 lg:pb-20"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:gap-16 xl:gap-20">
        <div className="max-w-[740px]">
          <motion.div
            data-motion-reduce
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUUM_EASE }}
            className="mb-5 inline-flex items-center gap-2.5 sm:mb-7"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00A8CC]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1E293B]/75 sm:text-xs">
              {t.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            data-motion-reduce
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: LUUM_EASE }}
            className="editorial-heading max-w-[18ch] text-[38px] font-semibold text-[#111827] sm:text-[54px] lg:text-[60px] xl:text-[68px]"
          >
            {t.title}
          </motion.h1>

          <motion.div
            data-motion-reduce
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: LUUM_EASE }}
            className="mt-5 flex max-w-[600px] flex-col gap-6 sm:mt-7 sm:gap-7"
          >
            <p className="text-[15px] leading-[1.75] text-[#1E293B]/80 sm:text-[16px]">
              {t.subtitleBeforeSmc}
              <strong className="font-semibold text-[#111827]">
                {t.subtitleSmc}
              </strong>
              {t.subtitleMiddle}
              <strong className="font-semibold text-[#111827]">
                {t.subtitleHimpel}
              </strong>
              {t.subtitleAfter}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <MagneticButton
                variant="primary"
                onClick={() => onOpenModal(defaultSurveyNeed)}
                className="px-6 py-3.5 text-[14px]"
              >
                <span>{t.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </MagneticButton>

              <motion.a
                href={comparisonTarget}
                onClick={scrollToComparison}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 py-2 text-[14px] font-medium text-[#111827] transition-colors hover:text-[#0E4C92]"
              >
                <span>{t.secondaryCta}</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-y-1"
                  strokeWidth={1.75}
                />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          ref={videoRef}
          data-motion-reduce
          initial={{ opacity: 0, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: LUUM_EASE }}
          className="mx-auto w-full max-w-[380px] lg:mx-0 lg:justify-self-end"
        >
          <div className="relative aspect-[9/16] overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#E5E7EB] shadow-[0_24px_70px_rgba(17,24,39,0.12)]">
            <motion.video
              data-motion-reduce
              style={{ y: videoParallax, scale: 1.06 }}
              src="/videos/luum-good-morning-ep01.mp4"
              poster="/images/hero-bathroom.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={t.videoAria}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
