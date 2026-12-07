"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { HOTLINE_DISPLAY, HOTLINE_TEL } from "@/data/luum-data";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { LuumLogo, LUUM_EASE, MagneticButton } from "./MotionPrimitives";

interface HeaderProps {
  onOpenModal: (defaultNeed?: string) => void;
  locale: Locale;
  displayLocale: Locale;
  localeSwitching: boolean;
  onLocaleChange: (locale: Locale) => void;
}

export function Header({
  onOpenModal,
  locale,
  displayLocale,
  localeSwitching,
  onLocaleChange,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const lenis = useLenis();
  const t = TRANSLATIONS[locale].header;
  const defaultSurveyNeed = TRANSLATIONS[locale].leadFooter.form.needs[0];

  const handleNavigation = (href: string) => {
    setMobileMenuOpen(false);
    window.history.replaceState(null, "", href);

    if (lenis) {
      lenis.scrollTo(href, {
        offset: -80,
        duration: 1.4,
        easing: (progress) =>
          Math.min(1, 1.001 - Math.pow(2, -10 * progress)),
      });
      return;
    }

    document.querySelector<HTMLElement>(href)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleLocaleChange = (nextLocale: Locale) => {
    setMobileMenuOpen(false);
    onLocaleChange(nextLocale);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationLine = 120;
        let currentHref: string | null = null;

        for (const { href } of t.navLinks) {
          const section = document.querySelector<HTMLElement>(href);
          if (section && section.getBoundingClientRect().top <= activationLine) {
            currentHref = href;
          }
        }

        setActiveHref(currentHref);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [locale, t.navLinks]);

  return (
    <>
      <header
        inert={localeSwitching}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 px-4 sm:px-6 lg:px-8"
            : "py-5 px-4 sm:px-6 lg:px-10"
        }`}
      >
        <div
          className={`mx-auto max-w-[1360px] flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "rounded-full bg-[#FAF9F6]/88 backdrop-blur-md border border-[#E5E7EB]/90 px-5 sm:px-7 py-2.5 shadow-[0_8px_30px_rgba(17,24,39,0.04)]"
              : "px-1 py-1"
          }`}
        >
          {/* Original LUUM logo */}
          <a
            href="#top"
            aria-label={t.homeAria}
            className="focus:outline-none"
          >
            <LuumLogo />
          </a>

          {/* Center: Subtle navigation links */}
          <nav
            aria-label={t.navAria}
            className="hidden lg:flex items-center gap-8"
          >
            {t.navLinks.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  handleNavigation(item.href);
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className={`text-[13.5px] font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:bg-[#0E4C92] after:transition-all after:duration-300 ${
                  activeHref === item.href
                    ? "text-[#0E4C92] after:w-full"
                    : "text-[#1E293B]/75 after:w-0 hover:text-[#111827] hover:after:w-full"
                }`}
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Language switch, hotline and CTA */}
          <div className="hidden md:flex items-center gap-5">
            <div
              aria-label={t.langAria}
              aria-busy={localeSwitching}
              className="flex items-center rounded-full border border-[#E5E7EB] bg-white/70 p-0.5 text-[11px] font-semibold"
            >
              {(["vi", "ko"] as const).map((option) => (
                <motion.button
                  key={option}
                  type="button"
                  aria-pressed={displayLocale === option}
                  disabled={localeSwitching}
                  onClick={() => handleLocaleChange(option)}
                  whileTap={{ scale: 0.92 }}
                  className={`relative isolate cursor-pointer rounded-full px-2.5 py-1.5 transition-colors disabled:cursor-wait ${
                    displayLocale === option
                      ? "text-white"
                      : "text-[#64748B] hover:text-[#111827]"
                  }`}
                >
                  {displayLocale === option && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="activeLanguagePill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#0E4C92]"
                    />
                  )}
                  <span className="relative z-10">
                    {option === "vi" ? "VI" : "KR"}
                  </span>
                </motion.button>
              ))}
            </div>
            <a
              href={HOTLINE_TEL}
              className="inline-flex items-center gap-2 font-mono text-[13px] tracking-tight text-[#1E293B] hover:text-[#0E4C92] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0E4C92]" strokeWidth={1.75} />
              <span>{HOTLINE_DISPLAY}</span>
            </a>

            <MagneticButton
              variant="primary"
              onClick={() => onOpenModal(defaultSurveyNeed)}
              className="px-5 py-2.5 text-[13px]"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.openMenuAria}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] bg-white/80 text-[#111827]"
          >
            <Menu className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#FAF9F6] flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-5">
              <LuumLogo />
              <div className="flex items-center gap-2">
                <div
                  aria-label={t.langAria}
                  aria-busy={localeSwitching}
                  className="flex items-center rounded-full border border-[#E5E7EB] bg-white p-0.5 text-[11px] font-semibold"
                >
                  {(["vi", "ko"] as const).map((option) => (
                    <motion.button
                      key={option}
                      type="button"
                      aria-pressed={displayLocale === option}
                      disabled={localeSwitching}
                      onClick={() => handleLocaleChange(option)}
                      whileTap={{ scale: 0.92 }}
                      className={`relative isolate cursor-pointer rounded-full px-2.5 py-1.5 transition-colors disabled:cursor-wait ${
                        displayLocale === option
                          ? "text-white"
                          : "text-[#64748B]"
                      }`}
                    >
                      {displayLocale === option && (
                        <motion.span
                          aria-hidden="true"
                          layoutId="activeLanguagePill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-[#0E4C92]"
                        />
                      )}
                      <span className="relative z-10">
                        {option === "vi" ? "VI" : "KR"}
                      </span>
                    </motion.button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.closeMenuAria}
                  className="w-10 h-10 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827]"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <nav className="flex flex-col divide-y divide-[#E5E7EB] my-auto">
              {t.navLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    handleNavigation(item.href);
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 * idx,
                    duration: 0.4,
                    ease: LUUM_EASE,
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="py-5 flex items-baseline justify-between text-2xl font-medium tracking-[-0.02em] text-[#111827]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#64748B]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#E5E7EB] pt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#64748B]">{t.hotlineLabel}</span>
                <a
                  href={HOTLINE_TEL}
                  className="font-mono font-medium text-[#111827]"
                >
                  {HOTLINE_DISPLAY}
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal(defaultSurveyNeed);
                }}
                className="w-full rounded-full bg-[#0E4C92] py-3.5 text-sm font-medium text-white"
              >
                {t.mobileCta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
