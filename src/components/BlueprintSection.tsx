"use client";

import React, { useState } from "react";
import { Layers, Sparkles, Maximize2, Check } from "lucide-react";
import { Locale, TRANSLATIONS } from "@/data/translations";
import { Reveal } from "./MotionPrimitives";

type HotspotKey = "bd1" | "access" | "lb" | "himpel";

const HIGHLIGHT_ICONS = [Layers, Sparkles, Maximize2];

interface BlueprintSectionProps {
  locale: Locale;
}

export function BlueprintSection({ locale }: BlueprintSectionProps) {
  const [active, setActive] = useState<HotspotKey>("bd1");
  const t = TRANSLATIONS[locale].blueprint;
  const current = t.hotspots[active];

  return (
    <section
      id="tran-smc"
      className="scroll-mt-24 py-20 sm:py-28 px-5 sm:px-8 lg:px-10 bg-[#FAF9F6] border-t border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Custom Interactive SVG Architectural Blueprint */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[12px] border border-[#E5E7EB] bg-white p-5 sm:p-8">
              {/* Blueprint Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#0E4C92]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#111827] font-medium">
                    {t.headerTitle}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {t.headerUnit}
                </span>
              </div>

              {/* SVG Schematic */}
              <div className="relative w-full overflow-hidden rounded-[8px] bg-[#FAF9F6] border border-[#E5E7EB] p-4 sm:p-6">
                <svg
                  viewBox="0 0 680 440"
                  className="w-full h-auto block"
                  role="img"
                  aria-label={t.svgAria}
                >
                  <defs>
                    <pattern
                      id="blueprintGrid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="0.6"
                      />
                    </pattern>
                    <linearGradient
                      id="coveGlow"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#00A8CC" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#00A8CC" stopOpacity="0.04" />
                    </linearGradient>
                  </defs>

                  {/* Subtle architectural grid background */}
                  <rect width="680" height="440" fill="url(#blueprintGrid)" />

                  {/* Outer Dimension Top: 1850 mm */}
                  <g stroke="#64748B" strokeWidth="1">
                    <line x1="90" y1="42" x2="590" y2="42" />
                    <line x1="90" y1="36" x2="90" y2="54" />
                    <line x1="590" y1="36" x2="590" y2="54" />
                  </g>
                  <rect x="282" y="30" width="116" height="22" fill="#FAF9F6" />
                  <text
                    x="340"
                    y="45"
                    textAnchor="middle"
                    className="font-mono text-[11px] fill-[#111827] font-medium"
                  >
                    1850 mm (BD1)
                  </text>

                  {/* Outer Dimension Left: 1350 mm */}
                  <g stroke="#64748B" strokeWidth="1">
                    <line x1="54" y1="74" x2="54" y2="338" />
                    <line x1="48" y1="74" x2="66" y2="74" />
                    <line x1="48" y1="338" x2="66" y2="338" />
                  </g>
                  <text
                    x="44"
                    y="206"
                    textAnchor="middle"
                    transform="rotate(-90 44 206)"
                    className="font-mono text-[11px] fill-[#111827] font-medium"
                  >
                    1350 mm
                  </text>

                  {/* Main Panel BD1 */}
                  <g
                    onClick={() => setActive("bd1")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="90"
                      y="74"
                      width="500"
                      height="264"
                      rx="2"
                      fill={active === "bd1" ? "#EFF6FF" : "#FFFFFF"}
                      stroke={active === "bd1" ? "#0E4C92" : "#1E293B"}
                      strokeWidth={active === "bd1" ? "2" : "1.4"}
                      className="transition-colors duration-200"
                    />
                    <text
                      x="108"
                      y="98"
                      className="font-mono text-[10.5px] fill-[#0E4C92] font-semibold"
                    >
                      MAIN PANEL · BD1
                    </text>
                    <text
                      x="108"
                      y="114"
                      className="font-mono text-[9.5px] fill-[#64748B]"
                    >
                      VIRGIN SMC COMPOSITE
                    </text>
                  </g>

                  {/* Hidden Access Door (750 x 900 mm) */}
                  <g
                    onClick={() => setActive("access")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="130"
                      y="138"
                      width="230"
                      height="156"
                      rx="2"
                      fill={active === "access" ? "#E0F2FE" : "#F8FAFC"}
                      stroke={active === "access" ? "#0E4C92" : "#00A8CC"}
                      strokeWidth={active === "access" ? "2" : "1.4"}
                      strokeDasharray="6 4"
                      className="transition-colors duration-200"
                    />
                    {/* Corner precision marks */}
                    <path
                      d="M130 150 V138 H142 M348 138 H360 V150 M130 282 V294 H142 M348 294 H360 V282"
                      fill="none"
                      stroke="#0E4C92"
                      strokeWidth="1.5"
                    />
                    <text
                      x="245"
                      y="207"
                      textAnchor="middle"
                      className="font-mono text-[11px] fill-[#111827] font-semibold"
                    >
                      {t.svgAccessDoorLabel}
                    </text>
                    <text
                      x="245"
                      y="225"
                      textAnchor="middle"
                      className="font-mono text-[10.5px] fill-[#0E4C92]"
                    >
                      750 × 900 mm
                    </text>
                  </g>

                  {/* HIMPEL Cutout Zone */}
                  <g
                    onClick={() => setActive("himpel")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="418"
                      y="156"
                      width="126"
                      height="118"
                      rx="3"
                      fill={active === "himpel" ? "#DBEAFE" : "#FAF9F6"}
                      stroke={active === "himpel" ? "#0E4C92" : "#64748B"}
                      strokeWidth={active === "himpel" ? "2" : "1.2"}
                      className="transition-colors duration-200"
                    />
                    {/* Minimal ventilation louver lines */}
                    <line
                      x1="436"
                      y1="184"
                      x2="526"
                      y2="184"
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                    />
                    <line
                      x1="436"
                      y1="194"
                      x2="526"
                      y2="194"
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                    />
                    <line
                      x1="436"
                      y1="204"
                      x2="526"
                      y2="204"
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                    />
                    <text
                      x="481"
                      y="234"
                      textAnchor="middle"
                      className="font-mono text-[10px] fill-[#111827] font-semibold"
                    >
                      HIMPEL UNIT
                    </text>
                    <text
                      x="481"
                      y="250"
                      textAnchor="middle"
                      className="font-mono text-[9px] fill-[#64748B]"
                    >
                      ZEROC / NOVA
                    </text>
                  </g>

                  {/* LB Indirect Lighting Cove (110 x 1850 x 90 mm) */}
                  <g
                    onClick={() => setActive("lb")}
                    className="cursor-pointer"
                  >
                    <rect
                      x="90"
                      y="338"
                      width="500"
                      height="34"
                      fill={active === "lb" ? "url(#coveGlow)" : "#F1F5F9"}
                      stroke={active === "lb" ? "#00A8CC" : "#1E293B"}
                      strokeWidth={active === "lb" ? "2" : "1.3"}
                      className="transition-colors duration-200"
                    />
                    {/* LED Strip Line */}
                    <line
                      x1="98"
                      y1="355"
                      x2="582"
                      y2="355"
                      stroke="#00A8CC"
                      strokeWidth="2"
                      strokeDasharray="10 5"
                    />
                    <text
                      x="340"
                      y="404"
                      textAnchor="middle"
                      className="font-mono text-[10.5px] fill-[#0E4C92] font-medium"
                    >
                      {t.svgLbLabel}
                    </text>
                  </g>

                  {/* LB Height Dimension Right */}
                  <g stroke="#00A8CC" strokeWidth="1">
                    <line x1="612" y1="338" x2="612" y2="372" />
                    <line x1="606" y1="338" x2="618" y2="338" />
                    <line x1="606" y1="372" x2="618" y2="372" />
                  </g>
                  <text
                    x="626"
                    y="359"
                    className="font-mono text-[10px] fill-[#00A8CC] font-medium"
                  >
                    110
                  </text>
                </svg>
              </div>

              {/* Interactive Selector Pills + Active Spec Readout */}
              <div className="mt-5 flex flex-wrap gap-2">
                {(Object.keys(t.hotspots) as HotspotKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActive(key)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-[0.06em] transition-all cursor-pointer border ${
                      active === key
                        ? "bg-[#0E4C92] text-white border-[#0E4C92]"
                        : "bg-[#FAF9F6] text-[#1E293B] border-[#E5E7EB] hover:border-[#111827]"
                    }`}
                  >
                    {t.hotspots[key].code}
                  </button>
                ))}
              </div>

              <div className="mt-4 p-4 sm:p-5 rounded-[8px] bg-[#FAF9F6] border border-[#E5E7EB]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="text-[15px] font-semibold text-[#111827]">
                    {current.name}
                  </h3>
                  <span className="font-mono text-[12px] text-[#0E4C92] font-medium">
                    {current.dimensions}
                  </span>
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#1E293B]/80">
                  {current.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Material Highlights */}
          <div className="lg:col-span-5 lg:pt-2">
            <Reveal>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92] block mb-4">
                {t.eyebrow}
              </span>
              <h2 className="editorial-heading text-[30px] sm:text-[40px] font-semibold text-[#111827] mb-5">
                {t.title}
              </h2>
              <p className="text-[15px] leading-[1.75] text-[#1E293B]/75 mb-10">
                {t.subtitle}
              </p>
            </Reveal>

            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {t.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx];
                return (
                  <Reveal key={item.title} delay={0.07 * idx}>
                    <div className="py-6 flex items-start gap-4">
                      <div className="w-9 h-9 shrink-0 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-[#0E4C92] mt-0.5">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <div>
                        <h3 className="text-[16px] font-semibold text-[#111827] mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-[14px] leading-[1.68] text-[#1E293B]/75">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Technical spec summary row */}
            <Reveal delay={0.22}>
              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-[8px] bg-white border border-[#E5E7EB]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] block mb-1">
                    {t.specMainPanelLabel}
                  </span>
                  <span className="font-mono text-[15px] font-semibold text-[#111827]">
                    1350 × 1850 mm
                  </span>
                </div>
                <div className="p-4 rounded-[8px] bg-white border border-[#E5E7EB]">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#64748B] block mb-1">
                    {t.specLbLabel}
                  </span>
                  <span className="font-mono text-[15px] font-semibold text-[#111827]">
                    110 × 1850 × 90 mm
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[13px] text-[#1E293B]/75">
                <Check className="w-4 h-4 text-[#00A8CC] shrink-0" />
                <span>{t.customFitNote}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
