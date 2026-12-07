"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import {
  Phone,
  ArrowUpRight,
  CheckCircle2,
  X,
  MapPin,
  CalendarCheck,
} from "lucide-react";
import { HOTLINE_DISPLAY, HOTLINE_TEL } from "@/data/luum-data";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { LuumLogo, Reveal, LUUM_EASE } from "./MotionPrimitives";

interface LeadFormState {
  fullName: string;
  phone: string;
  regionIndex: number;
  needIndex: number;
  note: string;
}

interface LeadFormFieldsProps {
  locale: Locale;
  initialNeed?: string;
  onSuccess: (summary: string) => void;
  dark?: boolean;
}

function LeadFormFields({
  locale,
  initialNeed,
  onSuccess,
  dark = true,
}: LeadFormFieldsProps) {
  const f = TRANSLATIONS[locale].leadFooter.form;
  const matchedNeedIndex = initialNeed ? f.needs.indexOf(initialNeed) : -1;

  const [form, setForm] = useState<LeadFormState>({
    fullName: "",
    phone: "",
    regionIndex: 0,
    needIndex: matchedNeedIndex >= 0 ? matchedNeedIndex : 0,
    note: initialNeed && matchedNeedIndex < 0 ? initialNeed : "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!initialNeed) return;
    const idx = f.needs.indexOf(initialNeed);
    setForm((prev) => ({
      ...prev,
      needIndex: idx >= 0 ? idx : prev.needIndex,
      note: idx < 0 ? initialNeed : "",
    }));
  }, [initialNeed, f.needs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) return;
    setSubmitting(true);
    const chosenRegion = f.regions[form.regionIndex] ?? f.regions[0];
    setTimeout(() => {
      setSubmitting(false);
      onSuccess(f.buildSuccessMsg(form.fullName, chosenRegion));
      setForm({
        fullName: "",
        phone: "",
        regionIndex: 0,
        needIndex: 0,
        note: "",
      });
    }, 450);
  };

  const labelClass = dark
    ? "block font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-400 mb-2"
    : "block font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#64748B] mb-2";

  const inputClass = dark
    ? "w-full rounded-[8px] bg-white/[0.05] border border-white/15 px-4 py-3 text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00A8CC] transition-colors"
    : "w-full rounded-[8px] bg-white border border-[#E5E7EB] px-4 py-3 text-[14.5px] text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0E4C92] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{f.fullNameLabel}</label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder={f.fullNamePlaceholder}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>{f.phoneLabel}</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder={f.phonePlaceholder}
            className={`${inputClass} font-mono`}
          />
        </div>
      </div>

      {/* Region Pills */}
      <div>
        <label className={labelClass}>{f.regionLabel}</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {f.regions.map((region, idx) => {
            const active = form.regionIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setForm({ ...form, regionIndex: idx })}
                className={`py-2.5 px-3 rounded-[8px] text-[13px] font-medium border transition-all cursor-pointer ${
                  dark
                    ? active
                      ? "bg-[#0E4C92] text-white border-[#00A8CC]/60"
                      : "bg-white/[0.04] text-slate-300 border-white/15 hover:border-white/40"
                    : active
                    ? "bg-[#0E4C92]/8 text-[#0E4C92] border-[#0E4C92]"
                    : "bg-white text-[#1E293B] border-[#E5E7EB] hover:border-[#111827]"
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>
      </div>

      {/* Need Selector */}
      <div>
        <label className={labelClass}>{f.needLabel}</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {f.needs.map((need, idx) => {
            const active = form.needIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setForm({ ...form, needIndex: idx })}
                className={`py-3 px-4 rounded-[8px] text-[13.5px] font-medium border text-left flex items-center justify-between transition-all cursor-pointer ${
                  dark
                    ? active
                      ? "bg-[#0E4C92] text-white border-[#00A8CC]/60"
                      : "bg-white/[0.04] text-slate-300 border-white/15 hover:border-white/40"
                    : active
                    ? "bg-[#0E4C92]/8 text-[#0E4C92] border-[#0E4C92]"
                    : "bg-white text-[#1E293B] border-[#E5E7EB] hover:border-[#111827]"
                }`}
              >
                <span>{need}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    active
                      ? "bg-[#00A8CC]"
                      : "bg-transparent border border-current opacity-40"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {form.note && (
        <div
          className={`px-3.5 py-2.5 rounded-[8px] text-[12.5px] font-mono ${
            dark
              ? "bg-white/[0.06] text-[#00A8CC] border border-white/10"
              : "bg-[#0E4C92]/6 text-[#0E4C92] border border-[#0E4C92]/20"
          }`}
        >
          {f.notePrefix} {form.note}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 rounded-full bg-[#0E4C92] hover:bg-[#0A3B73] text-white text-[14.5px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
      >
        <span>{submitting ? f.submittingText : f.submitText}</span>
        <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
      </button>

      <p
        className={`text-[12px] text-center ${
          dark ? "text-slate-400" : "text-[#64748B]"
        }`}
      >
        {f.privacyNote}
      </p>
    </form>
  );
}

interface LeadFormAndFooterProps {
  locale: Locale;
  modalOpen: boolean;
  modalDefaultNeed: string;
  onCloseModal: () => void;
  onOpenModal: (defaultNeed?: string) => void;
  selectedInlineNeed?: string;
}

export function LeadFormAndFooter({
  locale,
  modalOpen,
  modalDefaultNeed,
  onCloseModal,
  onOpenModal,
  selectedInlineNeed,
}: LeadFormAndFooterProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lenis = useLenis();
  const t = TRANSLATIONS[locale].leadFooter;
  const navLinks = TRANSLATIONS[locale].header.navLinks;

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 5500);
  };

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    event.stopPropagation();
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

  return (
    <>
      {/* 10. High-Contrast Dark Architectural Slate Lead Section */}
      <section
        id="dang-ky-khao-sat"
        className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-[#111827] text-white"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00A8CC] block mb-4">
                {t.eyebrow}
              </span>
              <h2 className="editorial-heading text-[32px] sm:text-[44px] font-semibold text-white mb-5">
                {t.title}
              </h2>
              <p className="text-[15px] leading-[1.75] text-slate-300 mb-10">
                {t.subtitle}
              </p>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <a
                  href={HOTLINE_TEL}
                  className="flex items-center gap-3.5 text-white hover:text-[#00A8CC] transition-colors"
                >
                  <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-[#00A8CC]" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 block">
                      {t.hotlineLabel}
                    </span>
                    <span className="font-mono text-[18px] font-semibold">
                      {HOTLINE_DISPLAY}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 text-slate-300 pt-2">
                  <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#00A8CC]" />
                  </span>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 block">
                      {t.showroomLabel}
                    </span>
                    <span className="text-[13.5px] leading-[1.55] block">
                      {t.showroomAddress}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Form Card */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-[14px] border border-white/12 bg-white/[0.03] p-6 sm:p-10">
                <LeadFormFields
                  locale={locale}
                  initialNeed={selectedInlineNeed}
                  dark={true}
                  onSuccess={(msg) => triggerToast(msg)}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Minimalist Architectural Footer */}
      <footer className="bg-[#111827] text-slate-400 border-t border-white/10 px-5 sm:px-8 lg:px-10 py-12">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <LuumLogo light />
              <div className="text-[13.5px] leading-[1.7] text-slate-400 max-w-md">
                <strong className="text-white font-medium block">
                  {t.footer.companyName}
                </strong>
                {t.footer.companyDesc}
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500 block">
                {t.footer.menuLabel}
              </span>
              <ul className="space-y-2 text-[13.5px]">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(event) => handleNavigation(event, link.href)}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500 block">
                {t.footer.contactLabel}
              </span>
              <p className="text-[13.5px] leading-[1.65]">
                {t.footer.addressFull}
              </p>
              <p className="font-mono text-[13.5px] text-white">
                {t.footer.hotlinePrefix} {HOTLINE_DISPLAY}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-slate-500">
            <span>
              © {new Date().getFullYear()} {t.footer.copyrightSuffix}
            </span>
            <span className="font-mono text-[11px] tracking-[0.08em]">
              {t.footer.tagline}
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar (Frosted Glass) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden px-3 pb-3 pt-2 bg-[#FAF9F6]/82 backdrop-blur-md border-t border-[#E5E7EB]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={HOTLINE_TEL}
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-full bg-white border border-[#E5E7EB] text-[#111827] font-mono text-[12.5px] font-medium active:scale-[0.98] transition-transform"
          >
            <Phone className="w-3.5 h-3.5 text-[#0E4C92]" />
            <span>
              {t.mobileBar.callPrefix} {HOTLINE_DISPLAY}
            </span>
          </a>
          <button
            type="button"
            onClick={() => onOpenModal(t.form.needs[0])}
            className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-full bg-[#0E4C92] text-white text-[13px] font-medium active:scale-[0.98] transition-transform"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>{t.mobileBar.surveyCta}</span>
          </button>
        </div>
      </div>

      {/* Consultation Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUUM_EASE }}
            onClick={onCloseModal}
            className="fixed inset-0 z-[75] bg-[#111827]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.modal.title}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.5, ease: LUUM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[14px] bg-[#FAF9F6] border border-[#E5E7EB] p-6 sm:p-8 my-auto will-change-[transform,opacity]"
            >
              <button
                type="button"
                onClick={onCloseModal}
                aria-label={t.modal.closeAria}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E4C92] block mb-2">
                {t.modal.eyebrow}
              </span>
              <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111827] mb-2">
                {t.modal.title}
              </h3>
              <p className="text-[13.5px] text-[#1E293B]/75 mb-6">
                {t.modal.subtitle}
              </p>

              <LeadFormFields
                locale={locale}
                initialNeed={modalDefaultNeed}
                dark={false}
                onSuccess={(msg) => {
                  onCloseModal();
                  triggerToast(msg);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instant Toast Confirmation */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: LUUM_EASE }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-md z-[85] rounded-[12px] bg-[#111827] text-white border border-white/15 px-5 py-4 shadow-[0_20px_50px_rgba(17,24,39,0.3)] flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#00A8CC] shrink-0 mt-0.5" />
            <div className="flex-1 text-[13.5px] leading-[1.55]">
              <strong className="block font-semibold text-white mb-0.5">
                {t.form.toastTitle}
              </strong>
              <span className="text-slate-300">{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              aria-label={t.form.toastCloseAria}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
