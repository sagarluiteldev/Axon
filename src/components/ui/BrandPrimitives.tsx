"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { registerGsapPlugins } from "@/lib/gsapEngine";

export function BrandLogoMark({ className = "w-8 h-5" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 36" fill="none" className={className}>
      <path
        d="M57.9995 8L52.416 15.0242C50.9664 16.8482 48.003 18 44.7608 18H12L17.5834 10.9758C19.033 9.15216 21.9965 8 25.2387 8H58H57.9995Z"
        fill="#00CC99"
      />
      <path
        d="M69.9995 0L64.416 2.8097C62.9664 3.53927 60.003 4 56.7608 4H24L29.5834 1.1903C31.033 0.460864 33.9965 0 37.2387 0H70H69.9995Z"
        fill="#00CC99"
      />
      <path
        d="M46 22L40.417 31.8338C38.9674 34.3874 36.0039 36 32.7617 36H0L5.58295 26.1662C7.03258 23.6126 9.99607 22 13.2383 22H46Z"
        fill="#00CC99"
      />
    </svg>
  );
}

export function DiamondBullet({ className = "w-2.5 h-2.5 text-marigold" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="none" className={className}>
      <rect y="5.65686" width="8" height="8" transform="rotate(-45 0 5.65686)" fill="currentColor" />
    </svg>
  );
}

export function SectionLabel({ text, light = false }: { text: string; light?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[12px] tracking-[0.06em] uppercase font-medium ${
        light ? "text-cream/85" : "text-graphite"
      }`}
    >
      <DiamondBullet className="w-2.5 h-2.5 text-marigold shrink-0" />
      <span>{text}</span>
    </div>
  );
}

export function PrimaryPillButton({
  href,
  label,
  variant = "linen",
  className = "",
}: {
  href: string;
  label: string;
  variant?: "linen" | "cream" | "marigold" | "coal";
  className?: string;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = linkRef.current;
    const textEl = textRef.current;
    const iconEl = iconRef.current;
    if (!el || !textEl || !iconEl) return;

    registerGsapPlugins();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const chars = Array.from(textEl.querySelectorAll<HTMLElement>("[data-btn-char]"));

    const onEnter = () => {
      gsap.killTweensOf(chars);
      gsap.killTweensOf(iconEl);

      if (chars.length) {
        gsap.fromTo(
          chars,
          { yPercent: 0 },
          { yPercent: -100, duration: 0.42, stagger: 0.018, ease: "power3.out" }
        );
      }

      gsap
        .timeline()
        .to(iconEl, { xPercent: 150, duration: 0.22, ease: "power2.in" })
        .set(iconEl, { xPercent: -150 })
        .to(iconEl, { xPercent: 0, duration: 0.34, ease: "power3.out" });
    };

    const onLeave = () => {
      if (chars.length) {
        gsap.to(chars, { yPercent: 0, duration: 0.3, stagger: 0.012, ease: "power2.out" });
      }
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [label]);

  const styles = {
    linen: "bg-linen hover:bg-linen/90 text-coal border border-coal/10",
    cream: "bg-cream hover:bg-white text-coal border border-coal/10",
    marigold: "bg-marigold hover:bg-marigold/90 text-coal",
    coal: "bg-coal hover:bg-coal/90 text-cream",
  }[variant];

  return (
    <Link
      ref={linkRef}
      href={href}
      className={`group inline-flex items-center gap-5 rounded-full pl-6 pr-1.5 py-1.5 text-[14px] font-normal transition-colors duration-300 w-fit ${styles} ${className}`}
    >
      <span ref={textRef} className="primary-button-text-roll">
        {label.split("").map((ch, idx) => (
          <span key={idx} data-btn-char className="inline-block">
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
      <span
        className={`w-[38px] h-[38px] rounded-full flex items-center justify-center overflow-hidden shrink-0 ${
          variant === "marigold" ? "bg-cream text-coal" : "bg-marigold text-coal"
        }`}
      >
        <svg
          ref={iconRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[20px] h-[20px]"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
    </Link>
  );
}

export function PathPinMarker({
  label,
  iconSrc,
  light = false,
}: {
  label?: string;
  iconSrc?: string;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2.5 md:gap-3 pointer-events-none select-none">
      <div
        className={`p-1 sm:p-1.5 md:p-2 rounded-[5px] sm:rounded-[6px] md:rounded-[7px] flex items-center gap-1 sm:gap-1.5 md:gap-2 shadow-sm border ${
          light
            ? "bg-cream text-coal border-white/20"
            : "bg-cream text-coal border-coal/10"
        }`}
      >
        {iconSrc && (
          <img
            src={iconSrc}
            alt=""
            aria-hidden="true"
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 object-contain shrink-0"
          />
        )}
        {label && (
          <span className="text-[9px] sm:text-[11px] md:text-[12px] leading-none font-normal whitespace-nowrap pr-0.5">
            {label}
          </span>
        )}
      </div>
      <div className="w-5 h-5 sm:w-7 sm:h-7 md:w-9 md:h-9 flex items-center justify-center relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-6 -6 52 52"
          fill="none"
          aria-hidden="true"
          className={`w-[30px] h-[30px] sm:w-[42px] sm:h-[42px] md:w-[52px] md:h-[52px] overflow-visible shrink-0 ${
            light ? "text-cream" : "text-marigold"
          }`}
        >
          <circle
            cx="20"
            cy="20"
            r="19.5"
            stroke="currentColor"
            strokeWidth="1"
            className="path-pin-ring"
          />
          <circle cx="20" cy="20" r="14.5" fill="currentColor" className="path-pin-halo" />
          <circle cx="20" cy="20" r="6" fill="currentColor" className="path-pin-dot" />
        </svg>
      </div>
    </div>
  );
}

export function CurvedCornerNotch({ className = "w-3 h-3 text-cream" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" className={className}>
      <path d="M0 0 H10 V10 A10 10 0 0 0 0 0 Z" fill="currentColor" />
    </svg>
  );
}

export function ScrollRevealStatement({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <p data-text-reveal className={className}>
      {text.split(" ").map((word, idx) => (
        <span key={`${word}-${idx}`} data-word className="inline-block mr-[0.26em] transition-opacity">
          {word}
        </span>
      ))}
    </p>
  );
}
