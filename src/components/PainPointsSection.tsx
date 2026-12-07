"use client";

import React from "react";
import { Droplets, Wind, Wrench } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal } from "./MotionPrimitives";

const ICONS = [Droplets, Wind, Wrench];

interface PainPointsSectionProps {
  locale: Locale;
}

export function PainPointsSection({ locale }: PainPointsSectionProps) {
  const t = TRANSLATIONS[locale].painPoints;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-10 border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 sm:mb-20 items-end">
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

        {/* 3-Column Hairline Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#E5E7EB] bg-white">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <Reveal key={item.code} delay={idx * 0.08} className="h-full">
                <article className="group relative h-full flex flex-col justify-between p-8 sm:p-10 border-r border-b border-[#E5E7EB] transition-colors duration-300 hover:bg-[#FAF9F6]">
                  {/* Crisp top highlight bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#0E4C92] scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between mb-10">
                      <span className="font-mono text-[12px] tracking-[0.14em] text-[#0E4C92] font-medium">
                        {item.code} / {item.label}
                      </span>
                      <div className="w-9 h-9 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#1E293B] group-hover:border-[#0E4C92]/40 group-hover:text-[#0E4C92] transition-colors">
                        <Icon className="w-4 h-4" strokeWidth={1.6} />
                      </div>
                    </div>

                    <h3 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] leading-[1.3] text-[#111827] mb-4">
                      {item.title}
                    </h3>

                    <p className="text-[14.5px] leading-[1.75] text-[#1E293B]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-10 pt-5 border-t border-[#E5E7EB] flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {item.detail}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E5E7EB] group-hover:bg-[#00A8CC] transition-colors" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
