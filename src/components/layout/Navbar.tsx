"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { BrandLogoMark } from "@/components/ui/BrandPrimitives";
import { initHeaderScrollHide, initInteractiveHovers, registerGsapPlugins } from "@/lib/gsapEngine";

interface SubmenuCard {
  title: string;
  subtitle: string;
  href: string;
  img: string;
}

const AGENCY_SUBMENU: SubmenuCard[] = [
  {
    title: "About Axon",
    subtitle: "Built to make every marketing dollar accountable to margin.",
    href: "/company",
    img: "/images/cargonic/nav-solutions.webp",
  },
  {
    title: "Leadership",
    subtitle: "Senior performance operators running every client account.",
    href: "/leadership",
    img: "/images/cargonic/nav-leadership.webp",
  },
  {
    title: "Careers",
    subtitle: "Join a lean studio across New York and London.",
    href: "/careers",
    img: "/images/cargonic/nav-careers.webp",
  },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const submenuRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileBackdropRef = useRef<HTMLDivElement>(null);
  const contactIconRef = useRef<SVGSVGElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [agencyOpen, setAgencyOpen] = useState(false);
  const prevMobileRef = useRef(false);
  const prevAgencyRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const scope = headerRef.current;
    if (!scope) return;
    registerGsapPlugins();
    const cleanScroll = initHeaderScrollHide(scope, 120);
    const cleanHover = initInteractiveHovers(scope);
    return () => {
      cleanScroll();
      cleanHover();
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.__kovaLenis) {
      mobileOpen ? window.__kovaLenis.stop() : window.__kovaLenis.start();
    }
  }, [mobileOpen]);

  // Smooth open & close animation for Desktop Agency mega-menu
  useEffect(() => {
    const el = submenuRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>("[data-submenu-card]");

    if (agencyOpen === prevAgencyRef.current) {
      if (!agencyOpen) gsap.set(el, { height: 0, autoAlpha: 0 });
      return;
    }
    prevAgencyRef.current = agencyOpen;

    gsap.killTweensOf([el, ...Array.from(cards)]);
    if (agencyOpen) {
      const tl = gsap.timeline();
      tl.fromTo(
        el,
        { height: el.offsetHeight || 0, autoAlpha: 0 },
        { height: "auto", autoAlpha: 1, duration: 0.44, ease: "expo.out" }
      ).fromTo(
        cards,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.05, ease: "power3.out" },
        0.06
      );
    } else {
      const tl = gsap.timeline();
      tl.to(cards, { y: -6, opacity: 0, duration: 0.16, stagger: 0.02, ease: "power2.in" }).to(
        el,
        { height: 0, autoAlpha: 0, duration: 0.28, ease: "power3.inOut" },
        0.04
      );
    }
  }, [agencyOpen]);

  // Smooth open & close animation for Mobile nav drawer
  useEffect(() => {
    const drawer = mobileDrawerRef.current;
    const backdrop = mobileBackdropRef.current;
    if (!drawer) return;
    const items = drawer.querySelectorAll<HTMLElement>("[data-mobile-nav-item]");
    const cta = drawer.querySelector<HTMLElement>("[data-mobile-nav-cta]");

    if (mobileOpen === prevMobileRef.current) {
      if (!mobileOpen) {
        gsap.set(drawer, { height: 0, y: -8, autoAlpha: 0 });
        if (backdrop) gsap.set(backdrop, { autoAlpha: 0 });
      }
      return;
    }
    prevMobileRef.current = mobileOpen;

    gsap.killTweensOf([drawer, backdrop, ...Array.from(items), cta].filter(Boolean));
    if (mobileOpen) {
      const tl = gsap.timeline();
      if (backdrop) {
        tl.to(backdrop, { autoAlpha: 1, duration: 0.32, ease: "power2.out" }, 0);
      }
      tl.fromTo(
        drawer,
        { height: drawer.offsetHeight || 0, y: -8, autoAlpha: 0 },
        { height: "auto", y: 0, autoAlpha: 1, duration: 0.48, ease: "expo.out" },
        0
      ).fromTo(
        items,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power3.out" },
        0.08
      );
      if (cta) {
        tl.fromTo(
          cta,
          { y: 12, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.36, ease: "back.out(1.4)" },
          0.22
        );
      }
    } else {
      const tl = gsap.timeline();
      if (cta) {
        tl.to(cta, { y: -6, opacity: 0, duration: 0.14, ease: "power2.in" }, 0);
      }
      tl.to(
        items,
        { y: -8, opacity: 0, duration: 0.18, stagger: { each: 0.02, from: "end" }, ease: "power2.in" },
        0
      ).to(
        drawer,
        { height: 0, y: -8, autoAlpha: 0, duration: 0.34, ease: "power3.inOut" },
        0.08
      );
      if (backdrop) {
        tl.to(backdrop, { autoAlpha: 0, duration: 0.28, ease: "power2.inOut" }, 0.08);
      }
    }
  }, [mobileOpen]);

  const handleOpenAgency = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setAgencyOpen(true);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setAgencyOpen(false), 130);
  };

  const handleContactHover = () => {
    const icon = contactIconRef.current;
    if (!icon) return;
    gsap.killTweensOf(icon);
    gsap
      .timeline()
      .to(icon, { xPercent: 150, opacity: 0, duration: 0.2, ease: "power2.in" })
      .set(icon, { xPercent: -150, opacity: 0 })
      .to(icon, { xPercent: 0, opacity: 1, duration: 0.3, ease: "power3.out" });
  };

  return (
    <header
      ref={headerRef}
      data-header-hide="120"
      className="fixed top-3 md:top-8 left-0 right-0 z-50 px-2.5 sm:px-3 md:px-4 pointer-events-none"
    >
      {/* Mobile dim backdrop */}
      <div
        ref={mobileBackdropRef}
        onClick={() => setMobileOpen(false)}
        style={{ opacity: 0, visibility: "hidden" }}
        className={`lg:hidden fixed inset-0 bg-coal/20 backdrop-blur-[2px] z-10 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      />

      <div
        className="max-w-[1150px] mx-auto relative z-20 pointer-events-auto"
        onMouseLeave={handleScheduleClose}
      >
        <div
          className={`relative z-20 flex items-center justify-between px-3.5 sm:px-4 py-1.5 sm:py-2 bg-cream border border-coal/10 shadow-[0_8px_32px_rgba(41,41,41,0.07)] transition-[border-radius] duration-300 ease-out ${
            agencyOpen ? "rounded-t-[28px] rounded-b-[20px]" : "rounded-[50px]"
          }`}
        >
          <Link href="/" onClick={() => setMobileOpen(false)} className="inline-flex items-center gap-2 sm:gap-2.5 text-coal font-medium text-[16px] sm:text-[18px] tracking-tight pl-0.5 sm:pl-1">
            <BrandLogoMark className="w-8 h-4.5 sm:w-9 sm:h-5" />
            <span>Axon</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 text-[14px] text-graphite">
            <Link href="/" onMouseEnter={() => setAgencyOpen(false)} className="px-3 py-2 rounded-full">
              Home
            </Link>

            <div onMouseEnter={handleOpenAgency}>
              <Link
                href="/company"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full hover:text-coal transition-colors"
              >
                <span data-nav-flash>Agency</span>
                <svg
                  viewBox="0 0 8 8"
                  fill="none"
                  className={`w-2 h-2 opacity-60 transition-transform duration-300 ease-out ${
                    agencyOpen ? "rotate-45 opacity-100" : ""
                  }`}
                >
                  <path d="M3.64706 8V4.35294H0V3.64706H3.64706V0H4.35294V3.64706H8V4.35294H4.35294V8H3.64706Z" fill="currentColor" />
                </svg>
              </Link>
            </div>

            <Link href="/case-studies" onMouseEnter={() => setAgencyOpen(false)} className="px-3 py-2 rounded-full hover:text-coal transition-colors">
              <span data-nav-flash>Case Studies</span>
            </Link>
            <Link href="/solutions" onMouseEnter={() => setAgencyOpen(false)} className="px-3 py-2 rounded-full hover:text-coal transition-colors">
              <span data-nav-flash>Services</span>
            </Link>
            <Link href="/insights" onMouseEnter={() => setAgencyOpen(false)} className="px-3 py-2 rounded-full hover:text-coal transition-colors">
              <span data-nav-flash>Insights</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              onMouseEnter={handleContactHover}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-marigold hover:bg-marigold/90 text-coal pl-4 pr-3 py-2 text-[13px] font-medium transition-colors"
            >
              <span>Contact Us</span>
              <span className="w-4 h-4 overflow-hidden inline-flex items-center justify-center">
                <svg
                  ref={contactIconRef}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-3.5 h-3.5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </Link>

            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 flex items-center justify-center active:scale-95 hover:opacity-75 transition-all duration-200 cursor-pointer"
            >
              <span className="w-[18px] h-3.5 relative block">
                <span
                  className={`absolute left-0 top-1/2 -mt-[0.75px] w-full h-[1.5px] bg-coal rounded-full origin-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.5px] rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 -mt-[0.75px] w-full h-[1.5px] bg-coal rounded-full origin-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[3.5px] rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop mega submenu matching Webflow .header-submenu */}
        <div
          ref={submenuRef}
          onMouseEnter={() => {
            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
          }}
          style={{ height: 0, opacity: 0, visibility: "hidden" }}
          className={`hidden lg:block absolute left-0 right-0 top-[calc(100%-18px)] z-10 bg-cream rounded-b-[40px] border-x border-b border-coal/10 shadow-2xl overflow-hidden ${
            agencyOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="pt-9 pb-7 px-7 grid grid-cols-3 gap-6">
            {AGENCY_SUBMENU.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                data-submenu-card
                data-arrow-card
                onClick={() => setAgencyOpen(false)}
                className="group flex flex-col text-coal"
              >
                <div className="h-[190px] w-full rounded-[7px] overflow-hidden border-2 border-white bg-linen">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-3.5 pl-0.5 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[14px] font-medium text-coal">{card.title}</div>
                    <p className="mt-1 text-[12px] text-graphite leading-[140%]">{card.subtitle}</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-linen group-hover:bg-marigold transition-colors flex items-center justify-center shrink-0 overflow-hidden">
                    <svg
                      data-arrow-icon
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 -960 960 960"
                      fill="currentColor"
                      className="w-4 h-4 text-coal"
                    >
                      <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu drawer */}
        <div
          ref={mobileDrawerRef}
          style={{ height: 0, opacity: 0, visibility: "hidden" }}
          className={`lg:hidden mt-2 rounded-[24px] bg-cream border border-coal/10 shadow-2xl overflow-hidden ${
            mobileOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="px-5 py-5 max-h-[calc(100dvh-5.5rem)] overflow-y-auto flex flex-col gap-2">
            {[
              { label: "Home", href: "/" },
              { label: "Agency", href: "/company" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Services", href: "/solutions" },
              { label: "Leadership", href: "/leadership" },
              { label: "Insights", href: "/insights" },
              { label: "Careers", href: "/careers" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-mobile-nav-item
                onClick={() => setMobileOpen(false)}
                className="text-[19px] py-2 border-b border-coal/10 text-coal flex items-center justify-between active:opacity-70 transition-opacity"
              >
                <span>{item.label}</span>
                <span className="text-graphite text-sm">&rarr;</span>
              </Link>
            ))}
            <Link
              href="/contact"
              data-mobile-nav-cta
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center items-center gap-2 rounded-full bg-marigold text-coal py-3.5 text-[15px] font-medium"
            >
              <span>Start a Project</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
