"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { LUUM_EASE, Reveal } from "./MotionPrimitives";

interface Certificate {
  src: string;
  title: Record<"vi" | "ko", string>;
  description: Record<"vi" | "ko", string>;
}

const clientLogos = Array.from({ length: 32 }, (_, index) => {
  const number = index + 1;
  const filename =
    number === 6 ? "6.jpg" : `client-logo-${number}.jpg`;

  return {
    src: `/images/client/${filename}`,
    alt: {
      vi: `Logo khách hàng và đối tác ${String(number).padStart(2, "0")}`,
      ko: `고객 및 파트너 로고 ${String(number).padStart(2, "0")}`,
    },
  };
});

const certificates: Certificate[] = [
  {
    src: `/images/certificate/${encodeURIComponent("Chứng nhận HB cho tấm trần SMC.PNG")}`,
    title: {
      vi: "Chứng nhận HB cho tấm trần SMC",
      ko: "SMC 천장 패널 HB 인증서",
    },
    description: {
      vi: "Chứng nhận vật liệu trần SMC",
      ko: "SMC 천장재 인증",
    },
  },
  {
    src: `/images/certificate/${encodeURIComponent("Chứng nhận hệ thống quản lý chất lượng ISO 90012015.PNG")}`,
    title: {
      vi: "Chứng nhận hệ thống quản lý chất lượng ISO 9001:2015",
      ko: "ISO 9001:2015 품질경영시스템 인증서",
    },
    description: {
      vi: "Hệ thống quản lý chất lượng",
      ko: "품질경영시스템",
    },
  },
  {
    src: `/images/certificate/${encodeURIComponent("Phiếu thử nghiệm KCL về khả năng chịu thời tiết.PNG")}`,
    title: {
      vi: "Phiếu thử nghiệm KCL về khả năng chịu thời tiết",
      ko: "KCL 내후성 시험성적서",
    },
    description: {
      vi: "Khả năng chịu thời tiết",
      ko: "내후성 시험",
    },
  },
  {
    src: `/images/certificate/${encodeURIComponent("Phiếu thử nghiệm KTR về độ bền khi đun sôi và độ cứng.PNG")}`,
    title: {
      vi: "Phiếu thử nghiệm KTR về độ bền khi đun sôi và độ cứng",
      ko: "KTR 끓는 물 시험 및 경도 시험성적서",
    },
    description: {
      vi: "Độ bền khi đun sôi và độ cứng",
      ko: "내열성 및 경도",
    },
  },
  {
    src: `/images/certificate/${encodeURIComponent("Phiếu thử nghiệm KTR về độ bền kéo, va đập Izod và độ cứng Rockwell.PNG")}`,
    title: {
      vi: "Phiếu thử nghiệm KTR về độ bền kéo, va đập Izod và độ cứng Rockwell",
      ko: "KTR 인장강도·아이조드 충격·로크웰 경도 시험성적서",
    },
    description: {
      vi: "Độ bền kéo, Izod và độ cứng Rockwell",
      ko: "인장·충격·경도 특성",
    },
  },
  {
    src: `/images/certificate/${encodeURIComponent("Phiếu thử nghiệm KTR về độ vuông góc, độ bền kéo và va đập Izod.PNG")}`,
    title: {
      vi: "Phiếu thử nghiệm KTR về độ vuông góc, độ bền kéo và va đập Izod",
      ko: "KTR 직각도·인장강도·아이조드 충격 시험성적서",
    },
    description: {
      vi: "Độ vuông góc, độ bền kéo và va đập Izod",
      ko: "직각도 및 기계적 특성",
    },
  },
];

interface TrustAndCertificatesProps {
  locale: "vi" | "ko";
}

export function TrustAndCertificates({ locale }: TrustAndCertificatesProps) {
  const lenis = useLenis();
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const copy =
    locale === "ko"
      ? {
          eyebrow: "LUUM · TRUST & QUALITY",
          title: "신뢰로 이어진 파트너십, 확인 가능한 품질 기준.",
          clients: "고객 및 파트너",
          certificates: "인증 및 시험 자료",
          certificateNote: "기업이 제공한 인증 및 시험 자료입니다.",
          view: "크게 보기",
          close: "인증 자료 닫기",
        }
      : {
          eyebrow: "LUUM · ĐỐI TÁC & CHẤT LƯỢNG",
          title: "Niềm tin từ những mối hợp tác, chất lượng từ hồ sơ kiểm định.",
          clients: "Khách hàng & đối tác",
          certificates: "Hồ sơ chứng nhận & kiểm định",
          certificateNote:
            "Tài liệu được hiển thị theo hồ sơ doanh nghiệp cung cấp.",
          view: "Nhấn để xem lớn",
          close: "Đóng hồ sơ chứng nhận",
        };

  useEffect(() => {
    if (!selectedCertificate) return;

    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lenis, selectedCertificate]);

  return (
    <>
      <section
        aria-labelledby="trust-heading"
        className="overflow-hidden border-t border-[#E5E7EB] bg-[#F3F2EE] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
      >
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#0E4C92]">
              {copy.eyebrow}
            </span>
            <h2
              id="trust-heading"
              className="editorial-heading max-w-[24ch] text-[30px] font-semibold text-[#111827] sm:text-[42px]"
            >
              {copy.title}
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mb-4 mt-12 flex items-end justify-between gap-4">
              <h3 className="text-[16px] font-semibold text-[#1E293B]">
                {copy.clients}
              </h3>
            </div>
            <div
              role="region"
              aria-label={copy.clients}
              className="client-marquee space-y-3 overflow-hidden"
            >
              {[0, 1].map((row) => (
                <div
                  key={row}
                  aria-hidden={row === 1}
                  className={`client-marquee-track flex w-max ${
                    row === 1 ? "client-marquee-track-reverse" : ""
                  }`}
                  style={{ animationDuration: row === 0 ? "44s" : "50s" }}
                >
                  {[0, 1].map((copyIndex) => (
                    <div
                      key={copyIndex}
                      aria-hidden={copyIndex === 1}
                      className="flex shrink-0 gap-3 pr-3"
                    >
                      {clientLogos.map((logo) => (
                        <div
                          key={`${copyIndex}-${logo.src}`}
                          className="client-logo-card group/logo flex h-[86px] w-[148px] shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-[#0E4C92]/40 hover:shadow-[0_12px_28px_rgba(14,76,146,0.10)]"
                        >
                          <img
                            src={logo.src}
                            alt={logo.alt[locale]}
                            loading="lazy"
                            decoding="async"
                            className="client-logo-image max-h-full max-w-full object-contain transition-transform duration-300 group-hover/logo:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-16 border-t border-[#D8DCE2] pt-10 sm:mt-20 sm:pt-12">
            <Reveal>
              <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-[19px] font-semibold text-[#111827]">
                  {copy.certificates}
                </h3>
                <p className="text-[12.5px] text-[#64748B]">
                  {copy.certificateNote}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {certificates.map((certificate, index) => (
                <Reveal key={certificate.src} delay={index * 0.06}>
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    aria-label={`${certificate.title[locale]}: ${copy.view}`}
                    className="group w-full cursor-pointer overflow-hidden rounded-xl border border-[#E5E7EB] bg-white text-left shadow-[0_3px_14px_rgba(17,24,39,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#0E4C92]/50 hover:shadow-[0_18px_38px_rgba(17,24,39,0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4C92]/50"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-white p-2.5 sm:p-4">
                      <img
                        src={certificate.src}
                        alt={certificate.title[locale]}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/95 text-[#0E4C92] opacity-0 shadow-sm transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex min-h-[112px] items-start justify-between gap-2 border-t border-[#E5E7EB] px-3 py-3 sm:px-4">
                      <div className="min-w-0">
                        <p className="line-clamp-3 text-[13px] font-semibold leading-5 text-[#111827] sm:text-[14px]">
                          {certificate.title[locale]}
                        </p>
                        <p className="mt-1 line-clamp-1 text-[11px] text-[#64748B] sm:text-[12px]">
                          {certificate.description[locale]}
                        </p>
                      </div>
                      <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#0E4C92]" />
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUUM_EASE }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111827]/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.5, ease: LUUM_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col items-center will-change-[transform,opacity]"
            >
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label={copy.close}
                className="absolute -right-2 -top-2 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#111827]/80 text-white transition-colors hover:bg-[#0E4C92] sm:-right-3 sm:-top-3"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedCertificate.src}
                alt={selectedCertificate.title[locale]}
                className="max-h-[92vh] max-w-full rounded-lg bg-white object-contain shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
