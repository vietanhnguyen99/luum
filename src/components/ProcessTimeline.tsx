"use client";

import React from "react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal } from "./MotionPrimitives";

interface ProcessTimelineProps {
  locale: Locale;
}

export function ProcessTimeline({ locale }: ProcessTimelineProps) {
  const t = TRANSLATIONS[locale].process;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-white border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-14 sm:mb-20">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
              {t.eyebrow}
            </span>
            <h2 className="editorial-heading text-[30px] sm:text-[42px] font-semibold text-[#111827] max-w-[20ch]">
              {t.title}
            </h2>
          </Reveal>
        </div>

        {/* Horizontal 5-Step Progression connected by 1px line */}
        <div className="relative">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] left-0 right-0 h-[1px] bg-[#E5E7EB]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {t.steps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.07}>
                <div className="group relative flex flex-col">
                  {/* Step Node */}
                  <div className="flex items-center gap-4 lg:block mb-5">
                    <div className="relative z-10 w-11 h-11 rounded-full bg-white border border-[#E5E7EB] group-hover:border-[#0E4C92] group-hover:bg-[#0E4C92] transition-colors duration-300 flex items-center justify-center">
                      <span className="font-mono text-[13px] font-medium text-[#111827] group-hover:text-white transition-colors">
                        {item.step}
                      </span>
                    </div>
                    <div className="lg:hidden flex-1 h-[1px] bg-[#E5E7EB]" />
                  </div>

                  <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#111827] group-hover:text-[#0E4C92] transition-colors duration-300 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.68] text-[#1E293B]/75 pr-2">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
