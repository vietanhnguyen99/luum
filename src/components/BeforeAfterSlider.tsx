"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal } from "./MotionPrimitives";

interface BeforeAfterSliderProps {
  locale: Locale;
}

export function BeforeAfterSlider({ locale }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const t = TRANSLATIONS[locale].beforeAfter;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useSpring(
    useTransform(scrollYProgress, [0, 1], [16, -16]),
    { stiffness: 90, damping: 24, mass: 0.35 }
  );

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      setPosition((prev) => Math.max(4, prev - 4));
    } else if (e.key === "ArrowRight") {
      setPosition((prev) => Math.min(96, prev + 4));
    }
  };

  return (
    <section
      id="before-after-section"
      className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-white border-t border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
              {t.eyebrow}
            </span>
            <h2 className="editorial-heading text-[30px] sm:text-[42px] lg:text-[46px] font-semibold text-[#111827] max-w-[20ch]">
              {t.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-[14.5px] leading-[1.7] text-[#1E293B]/75 max-w-[38ch]">
              {t.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Interactive Comparison Container */}
        <Reveal delay={0.12}>
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={t.sliderAria}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-[12px] overflow-hidden border border-[#E5E7EB] select-none touch-none cursor-ew-resize bg-[#111827]"
          >
            {/* AFTER IMAGE (Full base layer) */}
            <motion.img
              src="/images/after-bathroom.jpg"
              alt={t.afterAlt}
              draggable={false}
              data-motion-reduce
              style={{ y: imageY, scale: 1.08 }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* BEFORE IMAGE (Clipped overlay) */}
            <div
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="absolute inset-0 will-change-[clip-path]"
            >
              <motion.img
                src="/images/before-bathroom.jpg"
                alt={t.beforeAlt}
                draggable={false}
                data-motion-reduce
                style={{ y: imageY, scale: 1.08 }}
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>

            {/* Clean Pill Badges */}
            <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#111827]/78 backdrop-blur-md text-white px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {t.beforeBadge}
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6 z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0E4C92]/92 backdrop-blur-md text-white px-3.5 py-1.5 font-mono text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase border border-white/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00A8CC]" />
                {t.afterBadge}
              </span>
            </div>

            {/* Crisp Vertical Divider & Drag Handle */}
            <div
              style={{ left: `${position}%` }}
              className="pointer-events-none absolute inset-y-0 -translate-x-1/2 z-20 flex items-center justify-center"
            >
              <div className="w-[1.5px] h-full bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.25)]" />
              <div
                className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#111827] border border-[#E5E7EB] shadow-[0_8px_24px_rgba(17,24,39,0.18)] flex items-center justify-center transition-transform duration-150 ${
                  isDragging ? "scale-110 ring-4 ring-[#0E4C92]/25" : "scale-100"
                }`}
              >
                <MoveHorizontal className="w-4 h-4 text-[#0E4C92]" strokeWidth={2} />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Key Metrics Bar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border border-[#E5E7EB] rounded-[12px] overflow-hidden bg-[#FAF9F6] divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
          {t.metrics.map((metric, idx) => (
            <Reveal
              key={metric.value}
              delay={0.08 * idx}
              className="px-7 py-6 sm:py-7 flex items-baseline justify-between md:flex-col md:items-start gap-2"
            >
              <span className="font-mono text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0E4C92]">
                {metric.value}
              </span>
              <span className="text-[13.5px] text-[#1E293B]/80">
                {metric.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
