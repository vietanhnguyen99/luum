"use client";

import React from "react";
import { Check, Plus, ArrowUpRight } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal, MagneticButton } from "./MotionPrimitives";

interface ScopePricingSectionProps {
  onOpenModal: (defaultNeed?: string) => void;
  locale: Locale;
}

export function ScopePricingSection({
  onOpenModal,
  locale,
}: ScopePricingSectionProps) {
  const t = TRANSLATIONS[locale].scopePricing;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-[#FAF9F6] border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
              {t.eyebrow}
            </span>
            <h2 className="editorial-heading text-[30px] sm:text-[42px] font-semibold text-[#111827] max-w-[20ch]">
              {t.title}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-[14.5px] leading-[1.7] text-[#1E293B]/75 max-w-[40ch]">
              {t.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Minimalist 2-Column Specification Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#E5E7EB] rounded-[12px] overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB]">
          {/* Column 1: Included */}
          <div className="p-7 sm:p-10">
            <div className="flex items-center justify-between pb-5 mb-2 border-b border-[#E5E7EB]">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#0E4C92]/10 text-[#0E4C92] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <h3 className="text-[17px] font-semibold text-[#111827]">
                  {t.includedTitle}
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase text-[#0E4C92] font-medium">
                {t.includedBadge}
              </span>
            </div>

            <div className="divide-y divide-[#E5E7EB]">
              {t.includedItems.map((item) => (
                <div key={item.code} className="py-5 flex items-start gap-4">
                  <span className="font-mono text-[11px] text-[#64748B] pt-1 shrink-0">
                    {item.code}
                  </span>
                  <div>
                    <div className="text-[15px] font-medium text-[#111827]">
                      {item.title}
                    </div>
                    <p className="text-[13.5px] leading-[1.6] text-[#1E293B]/70 mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Configured Separately */}
          <div className="p-7 sm:p-10 bg-[#FAF9F6]/55 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 mb-2 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#111827]/8 text-[#111827] flex items-center justify-center">
                    <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#111827]">
                    {t.optionalTitle}
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase text-[#64748B]">
                  {t.optionalBadge}
                </span>
              </div>

              <div className="divide-y divide-[#E5E7EB]">
                {t.optionalItems.map((item) => (
                  <div key={item.code} className="py-5 flex items-start gap-4">
                    <span className="font-mono text-[11px] text-[#64748B] pt-1 shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-[#111827]">
                        {item.title}
                      </div>
                      <p className="text-[13.5px] leading-[1.6] text-[#1E293B]/70 mt-1">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="max-w-[22ch] text-[13px] leading-[1.5] text-[#64748B]">
                {t.quoteTurnaround}
              </p>
              <MagneticButton
                variant="primary"
                onClick={() => onOpenModal(t.modalNeed)}
                className="shrink-0 whitespace-nowrap px-5 py-3.5 text-[13.5px]"
              >
                <span>{t.cta}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
