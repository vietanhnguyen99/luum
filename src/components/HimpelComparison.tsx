"use client";

import React from "react";
import { Wind, Flame, Droplets, Sparkles, Check, ArrowUpRight } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal, MagneticButton } from "./MotionPrimitives";

const PILLAR_ICONS = [Flame, Droplets, Sparkles, Wind];

interface HimpelComparisonProps {
  onSelectPlan: (planLabel: string) => void;
  locale: Locale;
}

export function HimpelComparison({
  onSelectPlan,
  locale,
}: HimpelComparisonProps) {
  const t = TRANSLATIONS[locale].himpel;

  return (
    <section
      id="thiet-bi-himpel"
      className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-white border-t border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 sm:mb-18 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
                {t.eyebrow}
              </span>
              <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[46px] font-semibold text-[#111827]">
                {t.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={0.08}>
              <p className="text-[15px] leading-[1.7] text-[#1E293B]/75">
                {t.subtitle}
              </p>
            </Reveal>
          </div>
        </div>

        {/* 2-Column Architectural Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Standard Package: HIMPEL ZEROC */}
          <Reveal className="h-full">
            <div className="group h-full flex flex-col justify-between rounded-[12px] border border-[#E5E7EB] bg-[#FAF9F6] p-8 sm:p-11 transition-colors duration-300 hover:border-[#111827]/40">
              <div>
                <div className="flex items-center justify-between gap-4 pb-6 mb-7 border-b border-[#E5E7EB]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B] block mb-2">
                      {t.zeroc.tier}
                    </span>
                    <h3 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#111827]">
                      {t.zeroc.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[12px] px-3 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-[#1E293B]">
                    {t.zeroc.code}
                  </span>
                </div>

                <p className="text-[15px] leading-[1.75] text-[#1E293B]/80 mb-8">
                  {t.zeroc.description}
                </p>

                {/* Feature list */}
                <ul className="space-y-4 mb-10">
                  {t.zeroc.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-[14.5px] text-[#1E293B]"
                    >
                      <Check
                        className="w-4 h-4 text-[#0E4C92] shrink-0 mt-1"
                        strokeWidth={2}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Technical Specs Table */}
                <div className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB] text-[13px] mb-10">
                  {t.zeroc.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className="py-3 flex justify-between gap-4"
                    >
                      <span className="text-[#64748B] shrink-0">
                        {spec.label}
                      </span>
                      <span
                        className={`text-right ${
                          idx === 0
                            ? "font-mono text-[#111827] font-medium"
                            : idx === 1
                            ? "text-[#111827] font-medium"
                            : "text-[#111827]"
                        }`}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <MagneticButton
                  variant="secondary"
                  onClick={() => onSelectPlan(t.zeroc.planNote)}
                  className="w-full py-3.5 px-6 justify-center"
                >
                  <span>{t.zeroc.cta}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          {/* Premium Multifunction Package: HIMPEL NOVA */}
          <Reveal delay={0.1} className="h-full">
            <div className="group relative h-full flex flex-col justify-between rounded-[12px] border border-[#0E4C92] bg-white p-8 sm:p-11 transition-all duration-300">
              {/* Top subtle accent line */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-[#0E4C92] via-[#00A8CC] to-[#0E4C92]" />

              <div>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-7 border-b border-[#E5E7EB]">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0E4C92] font-medium">
                        {t.nova.tier}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#0E4C92] text-white font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-0.5">
                        {t.nova.recommendedBadge}
                      </span>
                    </div>
                    <h3 className="text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] text-[#111827]">
                      {t.nova.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[12px] px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#0E4C92]/25 text-[#0E4C92] font-medium">
                    {t.nova.code}
                  </span>
                </div>

                <p className="text-[15px] leading-[1.75] text-[#1E293B]/80 mb-7">
                  {t.nova.descriptionBefore}
                  <strong>{t.nova.descriptionStrong}</strong>
                  {t.nova.descriptionAfter}
                </p>

                {/* 4-in-1 Pillars Grid */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {t.nova.pillars.map((pillar, idx) => {
                    const Icon = PILLAR_ICONS[idx];
                    return (
                      <div
                        key={pillar.title}
                        className="p-3.5 rounded-[8px] bg-[#FAF9F6] border border-[#E5E7EB]"
                      >
                        <Icon
                          className="w-4 h-4 text-[#0E4C92] mb-2"
                          strokeWidth={1.75}
                        />
                        <div className="text-[13.5px] font-semibold text-[#111827]">
                          {pillar.title}
                        </div>
                        <div className="text-[12px] text-[#64748B] mt-0.5">
                          {pillar.sub}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Technical Specs Table */}
                <div className="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB] text-[13px] mb-10">
                  {t.nova.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className="py-3 flex justify-between gap-4"
                    >
                      <span className="text-[#64748B] shrink-0">
                        {spec.label}
                      </span>
                      <span
                        className={`text-right ${
                          idx === 0
                            ? "font-mono text-[#0E4C92] font-medium"
                            : idx === 1
                            ? "text-[#111827] font-medium"
                            : "text-[#111827]"
                        }`}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <MagneticButton
                  variant="primary"
                  onClick={() => onSelectPlan(t.nova.planNote)}
                  className="w-full py-3.5 px-6 justify-center"
                >
                  <span>{t.nova.cta}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
