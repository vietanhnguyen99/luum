"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const LUUM_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: RevealProps) {
  return (
    <motion.div
      data-motion-reduce
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.72,
        delay,
        ease: LUUM_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}

export function ParallaxMedia({
  children,
  className = "",
  distance = 16,
}: ParallaxMediaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useSpring(
    useTransform(scrollYProgress, [0, 1], [distance, -distance]),
    { stiffness: 90, damping: 24, mass: 0.35 }
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        data-motion-reduce
        style={{ y, scale: 1.12 }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "dark" | "outline";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.14);
    y.set((e.clientY - centerY) * 0.14);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    "relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4C92]/40 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants: Record<string, string> = {
    primary: "bg-[#0E4C92] text-white hover:bg-[#0A3B73]",
    secondary:
      "bg-white text-[#111827] border border-[#E5E7EB] hover:border-[#111827]",
    dark: "bg-[#111827] text-white hover:bg-[#0E4C92]",
    outline:
      "bg-transparent text-white border border-white/25 hover:border-white hover:bg-white/5",
  };

  const innerContent = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          scale: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: LUUM_EASE }}
        className="pointer-events-none absolute inset-0 rounded-full bg-white/10"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-motion-reduce
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className={`${baseStyles} ${variants[variant]} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${variants[variant]} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}

export function LuumLogo({ light = false }: { light?: boolean }) {
  return (
    <img
      src={light ? "/images/luum-logo-light.svg" : "/images/luum-logo.svg"}
      alt="LUUM"
      className="h-6 w-auto"
    />
  );
}
