"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal, LUUM_EASE } from "./MotionPrimitives";

interface FaqSectionProps {
  locale: Locale;
}

export function FaqSection({ locale }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS[locale].faq;

  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-[#FAF9F6] border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
                {t.eyebrow}
              </span>
              <h2 className="editorial-heading text-[30px] sm:text-[38px] font-semibold text-[#111827] mb-4">
                {t.title}
              </h2>
              <p className="text-[14.5px] leading-[1.7] text-[#1E293B]/75">
                {t.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 border-t border-[#E5E7EB]">
            {t.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className="border-b border-[#E5E7EB]">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11.5px] text-[#64748B] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[16px] sm:text-[17.5px] font-medium text-[#111827] group-hover:text-[#0E4C92] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`mt-1 w-7 h-7 rounded-full border border-[#E5E7EB] flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-[#0E4C92] border-[#0E4C92] text-white rotate-45"
                          : "bg-white text-[#111827] group-hover:border-[#111827]"
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: LUUM_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-9 pr-4 sm:pr-12 text-[14.5px] leading-[1.75] text-[#1E293B]/80">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
