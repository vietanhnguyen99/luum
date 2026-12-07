"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Clock,
  ShieldCheck,
  FileCheck2,
  Award,
  X,
  ExternalLink,
} from "lucide-react";
import { Locale, ProjectCaseItem, TRANSLATIONS } from "@/data/translations";
import {
  Reveal,
  MagneticButton,
  LUUM_EASE,
  ParallaxMedia,
} from "./MotionPrimitives";

const TRUST_ICONS = [FileCheck2, ShieldCheck, Award];

interface ProjectsAndShowroomProps {
  onOpenModal: (defaultNeed?: string) => void;
  locale: Locale;
}

export function ProjectsAndShowroom({
  onOpenModal,
  locale,
}: ProjectsAndShowroomProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const t = TRANSLATIONS[locale].projectsShowroom;
  const showroomNeed = TRANSLATIONS[locale].leadFooter.form.needs[1];
  const selectedProject: ProjectCaseItem | null =
    t.projects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <>
      {/* 9A. Case Studies (Công trình thực tế) */}
      <section
        id="cong-trinh"
        className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-[#FAF9F6] border-t border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
                {t.projectsEyebrow}
              </span>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] font-semibold text-[#111827] max-w-[20ch]">
                {t.projectsTitle}
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[14.5px] leading-[1.7] text-[#1E293B]/75 max-w-[38ch]">
                {t.projectsSubtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {t.projects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <article
                  onClick={() => setSelectedProjectId(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProjectId(project.id);
                    }
                  }}
                  className="group cursor-pointer h-full flex flex-col rounded-[12px] border border-[#E5E7EB] bg-white overflow-hidden transition-colors duration-300 hover:border-[#0E4C92]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4C92]/40"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E5E7EB]">
                    <ParallaxMedia className="h-full w-full">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </ParallaxMedia>
                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#FAF9F6]/92 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-[#111827] border border-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {project.code}
                        </span>
                        <span className="font-mono text-[11px] text-[#0E4C92]">
                          {project.duration}
                        </span>
                      </div>
                      <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#111827] group-hover:text-[#0E4C92] transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.65] text-[#1E293B]/75">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-[13px] font-medium text-[#111827]">
                      <span>{t.viewDetail}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0E4C92] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9B. Experience Showroom & Trust Section */}
      <section
        id="showroom"
        className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-white border-t border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left: Showroom Info */}
            <Reveal className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
                  {t.showroomEyebrow}
                </span>
                <h2 className="editorial-heading text-[30px] sm:text-[40px] font-semibold text-[#111827] mb-5">
                  {t.showroomTitle}
                </h2>
                <p className="text-[15px] leading-[1.75] text-[#1E293B]/75 mb-8">
                  {t.showroomSubtitle}
                </p>

                <div className="space-y-4 py-6 border-t border-b border-[#E5E7EB]">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="w-4 h-4 text-[#0E4C92] shrink-0 mt-1"
                      strokeWidth={1.8}
                    />
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] block mb-0.5">
                        {t.addressLabel}
                      </span>
                      <p className="text-[14.5px] font-medium text-[#111827] leading-[1.55]">
                        {t.addressValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="w-4 h-4 text-[#0E4C92] shrink-0 mt-1"
                      strokeWidth={1.8}
                    />
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] block mb-0.5">
                        {t.hoursLabel}
                      </span>
                      <p className="text-[14.5px] text-[#111827]">
                        {t.hoursValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="primary"
                  onClick={() => onOpenModal(showroomNeed)}
                  className="px-6 py-3.5 text-[14px]"
                >
                  <span>{t.bookVisitCta}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </MagneticButton>

                <a
                  href="https://maps.google.com/?q=12D+Lo+A10+KDT+Nam+Trung+Yen+Yen+Hoa+Cau+Giay+Ha+Noi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1E293B] hover:text-[#0E4C92] transition-colors"
                >
                  <span>{t.mapsCta}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Reveal>

            {/* Right: Showroom Gallery Photo + Architectural Map Card */}
            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-5">
              <div className="relative aspect-[16/9.5] rounded-[12px] overflow-hidden border border-[#E5E7EB] bg-[#FAF9F6]">
                <ParallaxMedia className="h-full w-full">
                  <img
                    src="/images/showroom-luum.jpg"
                    alt={t.showroomImgAlt}
                    className="h-full w-full object-cover"
                  />
                </ParallaxMedia>
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto rounded-[10px] bg-[#FAF9F6]/94 backdrop-blur-md border border-white/70 p-4 max-w-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#00A8CC]" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0E4C92] font-medium">
                      {t.showroomBadgeTitle}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#1E293B] leading-[1.5]">
                    {t.showroomBadgeDesc}
                  </p>
                </div>
              </div>

              {/* Clean Trust & Origin Badge Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#E5E7EB] rounded-[12px] bg-[#FAF9F6] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
                {t.trustBadges.map((badge, idx) => {
                  const Icon = TRUST_ICONS[idx];
                  return (
                    <div
                      key={badge.title}
                      className="p-4 sm:p-5 flex items-center gap-3"
                    >
                      <Icon
                        className="w-5 h-5 text-[#0E4C92] shrink-0"
                        strokeWidth={1.6}
                      />
                      <div>
                        <div className="font-mono text-[11px] font-semibold text-[#111827]">
                          {badge.title}
                        </div>
                        <div className="text-[12px] text-[#64748B]">
                          {badge.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Case Study Modal Preview */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUUM_EASE }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-[70] bg-[#111827]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.5, ease: LUUM_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[14px] bg-[#FAF9F6] border border-[#E5E7EB] overflow-hidden my-auto max-h-[90vh] flex flex-col will-change-[transform,opacity]"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label={t.modalCloseAria}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[#E5E7EB] flex items-center justify-center text-[#111827] hover:bg-[#111827] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] w-full bg-[#E5E7EB] shrink-0 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="font-mono text-[11px] text-[#0E4C92] font-medium">
                      {selectedProject.code}
                    </span>
                    <span className="text-[#CBD5E1]">·</span>
                    <span className="text-[12.5px] text-[#64748B]">
                      {selectedProject.location}
                    </span>
                  </div>
                  <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111827]">
                    {selectedProject.title}
                  </h3>
                </div>

                {/* Specs Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-[10px] bg-white border border-[#E5E7EB]">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#64748B] block">
                      {t.modalAreaLabel}
                    </span>
                    <span className="font-mono text-[13.5px] font-semibold text-[#111827]">
                      {selectedProject.area}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase text-[#64748B] block">
                      {t.modalDurationLabel}
                    </span>
                    <span className="font-mono text-[13.5px] font-semibold text-[#0E4C92]">
                      {selectedProject.duration}
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="font-mono text-[10px] uppercase text-[#64748B] block">
                      {t.modalConfigLabel}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#111827]">
                      {selectedProject.tags[1]}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-[14px] leading-[1.7] text-[#1E293B]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B] block mb-1">
                      {t.modalChallengeLabel}
                    </span>
                    <p>{selectedProject.challenge}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0E4C92] block mb-1">
                      {t.modalSolutionLabel}
                    </span>
                    <p>{selectedProject.solution}</p>
                  </div>
                  <div className="pt-2 text-[13px] font-mono text-[#64748B]">
                    {t.modalFullConfigPrefix} {selectedProject.config}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[13px] text-[#64748B]">
                    {t.modalPrompt}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProjectId(null);
                      onOpenModal(`${t.modalNeedPrefix} ${title}`);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E4C92] text-white px-5 py-2.5 text-[13.5px] font-medium hover:bg-[#0A3B73] transition-colors cursor-pointer"
                  >
                    <span>{t.modalCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
