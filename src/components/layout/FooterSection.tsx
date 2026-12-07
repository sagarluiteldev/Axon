"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  BrandLogoMark,
  CurvedCornerNotch,
  DiamondBullet,
  PathPinMarker,
  PrimaryPillButton,
} from "@/components/ui/BrandPrimitives";
import { initInteractiveHovers, initMotionPaths, initTextRevealAnimations } from "@/lib/gsapEngine";

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = footerRef.current;
    if (!scope) return;
    const cleanMp = initMotionPaths(scope);
    const cleanHover = initInteractiveHovers(scope);
    const cleanText = initTextRevealAnimations(scope);
    return () => {
      cleanMp();
      cleanHover();
      cleanText();
    };
  }, []);

  return (
    <footer ref={footerRef} id="site-footer" className="bg-cream pt-8 pb-6 overflow-hidden">
      {/* Top Get-Started CTA matching Webflow .footer-get-started-wrapper */}
      <div className="site-container pt-8 pb-14 sm:pt-12 sm:pb-20 md:pb-24 flex flex-col items-center text-center gap-6 sm:gap-7">
        <div className="flex flex-col sm:flex-row items-center gap-3.5">
          <div className="flex items-center -space-x-2.5">
            <img
              src="/images/cargonic/avatar-1.webp"
              alt="Axon strategist"
              className="w-11 h-11 rounded-full object-cover border-2 border-cream"
            />
            <img
              src="/images/cargonic/avatar-2.webp"
              alt="Axon analyst"
              className="w-11 h-11 rounded-full object-cover border-2 border-cream"
            />
            <img
              src="/images/cargonic/avatar-3.webp"
              alt="Axon creative lead"
              className="w-11 h-11 rounded-full object-cover border-2 border-cream"
            />
          </div>
          <div className="inline-flex items-center gap-2 text-[13px] text-graphite">
            <DiamondBullet className="w-2 h-2 text-marigold" />
            <span>Ready to scale smarter</span>
          </div>
        </div>

        <h2 data-text-anim="words" className="text-h3 md:text-[2.3rem] text-coal max-w-[26ch] leading-[118%]">
          Let us build your next growth quarter with full attribution clarity.
        </h2>

        <PrimaryPillButton href="/contact" label="Start a Project" variant="marigold" />
      </div>

      {/* Main Linen Rounded Card with Curved Corner Notch + Dual Motion Path */}
      <div className="site-container">
        <div className="relative rounded-[15px] bg-linen overflow-hidden min-h-[540px] md:min-h-[680px] flex flex-col justify-between">
          {/* Top-right cream notch matching .footer-top-right-space */}
          <div className="hidden lg:block absolute top-0 right-0 w-[180px] h-[190px] bg-cream rounded-bl-[10px] z-10 pointer-events-none">
            <CurvedCornerNotch className="w-[10px] h-[10px] text-cream absolute top-0 right-full" />
            <CurvedCornerNotch className="w-[10px] h-[10px] text-cream absolute top-full right-0" />
          </div>

          <div className="relative z-10 px-6 md:px-10 pt-10 md:pt-12 pb-12 border-b border-coal/15 flex flex-col lg:flex-row justify-between gap-12">
            <div className="lg:w-4/12 flex flex-col justify-between gap-6">
              <div>
                <BrandLogoMark className="w-[70px] h-[36px]" />
                <p className="mt-5 text-[14px] text-graphite leading-[160%] max-w-[30ch]">
                  Axon is a performance marketing and attribution partner helping consumer and SaaS teams turn paid acquisition into measurable revenue across 40+ markets.
                </p>
              </div>
            </div>

            <div className="lg:w-8/12 lg:pr-44">
              <nav className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 gap-y-2 text-[1.65rem] sm:text-h3 md:text-[2.4rem] text-coal leading-[115%]">
                {[
                  { label: "Home", href: "/" },
                  { label: "Agency", href: "/company" },
                  { label: "Case Studies", href: "/case-studies" },
                  { label: "Services", href: "/solutions" },
                  { label: "Insights", href: "/insights" },
                ].map((item, idx, arr) => (
                  <span key={item.href} className="inline-flex items-center gap-3">
                    <Link href={item.href} className="transition-colors">
                      <span data-nav-flash>{item.label}</span>
                    </Link>
                    {idx < arr.length - 1 && <span className="text-graphite/45 text-[24px] select-none">/</span>}
                  </span>
                ))}
              </nav>
            </div>
          </div>

          <div className="relative z-10 px-6 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-2 text-[14px]">
              <h4 className="text-graphite mb-3 text-[13px]">Contact</h4>
              <div className="flex flex-col gap-1.5 text-coal">
                <a href="mailto:hello@axon.io" className="hover:text-graphite transition-colors">
                  hello@axon.io
                </a>
                <a href="tel:+12128943120" className="hover:text-graphite transition-colors">
                  +1 (212) 894-3120
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[14px]">
              <div>
                <h4 className="text-graphite mb-3 text-[13px]">Pages</h4>
                <ul className="space-y-2 text-coal">
                  <li><Link href="/careers" className="hover:text-graphite">Careers</Link></li>
                  <li><Link href="/leadership" className="hover:text-graphite">Leadership</Link></li>
                  <li><Link href="/privacy-policy" className="hover:text-graphite">Privacy Policy</Link></li>
                  <li><Link href="/terms-of-use" className="hover:text-graphite">Terms of Use</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-graphite mb-3 text-[13px]">Stay Connected</h4>
                <ul className="space-y-2 text-coal">
                  <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-graphite">LinkedIn</a></li>
                  <li><a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-graphite">X / Twitter</a></li>
                  <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-graphite">Instagram</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-graphite mb-3 text-[13px]">Studio</h4>
                <p className="text-coal leading-[160%]">
                  New York &amp; London<br />
                  228 Park Ave S, New York
                </p>
              </div>
            </div>
          </div>

          {/* Background dual mirrored motion path with 3 riding pins */}
          <div
            data-mp="scene"
            data-mp-duration="60"
            data-mp-boost="1"
            className="relative w-full pointer-events-none mt-2"
          >
            <svg viewBox="0 0 1480 210" fill="none" className="w-full h-auto block">
              <path
                data-mp="path"
                opacity="0.55"
                d="M0.554688 9.1386C59.888 -8.02806 266.755 -5.06139 619.555 144.139C972.355 293.339 1338.89 144.639 1478.05 51.6387"
                strokeWidth="4"
                stroke="#F0EFE9"
                className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
              />
            </svg>
            <svg
              viewBox="0 0 1480 210"
              fill="none"
              aria-hidden="true"
              className="w-full h-auto block absolute inset-0 -scale-x-100"
            >
              <path
                opacity="0.45"
                d="M0.554688 9.1386C59.888 -8.02806 266.755 -5.06139 619.555 144.139C972.355 293.339 1338.89 144.639 1478.05 51.6387"
                strokeWidth="4"
                stroke="#F0EFE9"
                className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
              />
            </svg>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-pallet.svg" label="New York" />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-sea-freight.svg" label="Global Media" />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-pallet.svg" label="London" />
            </div>
          </div>

          <div className="relative z-10 px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-graphite">
            <span>&copy; {new Date().getFullYear()} Axon. All rights reserved.</span>
            <span>Performance Marketing &amp; Revenue Attribution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
