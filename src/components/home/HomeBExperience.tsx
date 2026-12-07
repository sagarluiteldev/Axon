"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import {
  CASE_STUDIES,
  OPEN_POSITIONS,
  PROCESS_STEPS,
  SOLUTIONS,
  TEAM_MEMBERS,
  type TeamMember,
} from "@/data/agencyData";
import {
  CurvedCornerNotch,
  DiamondBullet,
  PathPinMarker,
  PrimaryPillButton,
  ScrollRevealStatement,
  SectionLabel,
} from "@/components/ui/BrandPrimitives";
import {
  BentoBarChartSvg,
  BentoMiddleChartSvg,
  BentoSignalRingsSvg,
  BentoTopLeftPlaneSvg,
  CaseRoutePinSvg,
  MarigoldHubSvg,
  OperationsSparkline1Svg,
  OperationsSparkline2Svg,
  ProcessArcSvg,
  ProcessSparklineSvg,
  SolutionsGaugeSvg,
  SolutionsLineChartSvg,
  StatRingPartnersSvg,
  StatRingUsersSvg,
  TrustBadgeDocumentSvg,
  TrustBadgeGlobeSvg,
  TrustBadgeShieldSvg,
} from "@/components/home/TemplateSvgs";
import {
  initDrawSvgs,
  initFlyInAndShrink,
  initInteractiveHovers,
  initLayeredStack,
  initMotionPaths,
  initParallaxEffects,
  initPopGridAndStagger,
  initProcessStepsScroll,
  initScrollTextHighlight,
  initStatCounters,
  initTextRevealAnimations,
  registerGsapPlugins,
} from "@/lib/gsapEngine";

interface HomeBExperienceProps {
  media: Record<string, string>;
}

const CLIENT_LOGOS = [
  { src: "/images/cargonic/client-1.svg", alt: "Partner brand logo 1" },
  { src: "/images/cargonic/client-2.svg", alt: "Partner brand logo 2" },
  { src: "/images/cargonic/client-3.svg", alt: "Partner brand logo 3" },
  { src: "/images/cargonic/client-4.svg", alt: "Partner brand logo 4" },
  { src: "/images/cargonic/client-5.svg", alt: "Partner brand logo 5" },
  { src: "/images/cargonic/client-6.svg", alt: "Partner brand logo 6" },
  { src: "/images/cargonic/client-7.svg", alt: "Partner brand logo 7" },
];

const CASE_ICONS = [
  "/images/cargonic/path-icon-pallet.svg",
  "/images/cargonic/path-icon-forklift.svg",
  "/images/cargonic/path-icon-package.svg",
];

export function HomeBExperience({ media }: HomeBExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const teamViewportRef = useRef<HTMLDivElement>(null);
  const teamTrackRef = useRef<HTMLDivElement>(null);
  const accordionRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [activeSolution, setActiveSolution] = useState(0);
  const [teamIndex, setTeamIndex] = useState(0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    const scope = rootRef.current;
    if (!scope) return;
    registerGsapPlugins();

    const cleanTextAnim = initTextRevealAnimations(scope);
    const cleanFly = initFlyInAndShrink(scope);
    const cleanParallax = initParallaxEffects(scope);
    const cleanPop = initPopGridAndStagger(scope);
    const cleanCounters = initStatCounters(scope);
    const cleanMp = initMotionPaths(scope);
    const cleanDraw = initDrawSvgs(scope);
    const cleanStack = initLayeredStack(scope);
    const cleanProcess = initProcessStepsScroll(scope);
    const cleanTextHighlight = initScrollTextHighlight(scope);
    const cleanHover = initInteractiveHovers(scope);

    // Client logo marquee + hover slow-to-stop
    const marqueeCtx = gsap.context(() => {
      if (marqueeRef.current) {
        const tween = gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
        const parent = marqueeRef.current.parentElement;
        const slow = () => gsap.to(tween, { timeScale: 0, duration: 0.6, ease: "power2.out", overwrite: true });
        const resume = () => gsap.to(tween, { timeScale: 1, duration: 0.6, ease: "power2.in", overwrite: true });
        parent?.addEventListener("mouseenter", slow);
        parent?.addEventListener("mouseleave", resume);
      }
    }, scope);

    // Draggable team carousel matching Webflow boundedRow (with responsive resize bounds)
    let draggableInstance: Draggable[] = [];
    const onTeamResize = () => {
      if (!teamTrackRef.current || !teamViewportRef.current || !draggableInstance[0]) return;
      const minX = Math.min(0, teamViewportRef.current.clientWidth - teamTrackRef.current.scrollWidth);
      draggableInstance[0].applyBounds({ minX, maxX: 0 });
    };
    if (teamTrackRef.current && teamViewportRef.current) {
      const track = teamTrackRef.current;
      const viewport = teamViewportRef.current;
      const getMinX = () => Math.min(0, viewport.clientWidth - track.scrollWidth);

      draggableInstance = Draggable.create(track, {
        type: "x",
        trigger: viewport,
        bounds: { minX: getMinX(), maxX: 0 },
        edgeResistance: 0.85,
        onPress: () => {
          gsap.killTweensOf(track);
          gsap.set(viewport, { cursor: "grabbing" });
          draggableInstance[0]?.applyBounds({ minX: getMinX(), maxX: 0 });
        },
        onRelease: function () {
          gsap.set(viewport, { cursor: "grab" });
          const firstChild = track.firstElementChild as HTMLElement | null;
          const step = (firstChild?.offsetWidth || 420) + 16;
          const snappedIdx = Math.min(
            TEAM_MEMBERS.length - 1,
            Math.max(0, Math.round(Math.abs(this.x) / step))
          );
          setTeamIndex(snappedIdx);
          gsap.to(track, {
            x: Math.max(getMinX(), -snappedIdx * step),
            duration: 0.45,
            ease: "power2.out",
          });
        },
      });
      window.addEventListener("resize", onTeamResize);
    }

    return () => {
      window.removeEventListener("resize", onTeamResize);
      draggableInstance.forEach((d) => d.kill());
      marqueeCtx.revert();
      cleanTextAnim();
      cleanFly();
      cleanParallax();
      cleanPop();
      cleanCounters();
      cleanDraw();
      cleanMp();
      cleanStack();
      cleanProcess();
      cleanTextHighlight();
      cleanHover();
    };
  }, []);

  // GSAP accordion smooth height tween
  useEffect(() => {
    accordionRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      const isOpen = idx === activeSolution;
      gsap.to(panel, {
        height: isOpen ? "auto" : 0,
        opacity: isOpen ? 1 : 0,
        duration: 0.45,
        ease: "power2.inOut",
        overwrite: true,
      });
    });
  }, [activeSolution]);

  const shiftTeam = (dir: -1 | 1) => {
    setTeamIndex((prev) => {
      const next = (prev + dir + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
      if (teamTrackRef.current && teamViewportRef.current) {
        const track = teamTrackRef.current;
        const viewport = teamViewportRef.current;
        const firstChild = track.firstElementChild as HTMLElement | null;
        const step = (firstChild?.offsetWidth || 420) + 16;
        const minX = Math.min(0, viewport.clientWidth - track.scrollWidth);
        gsap.to(track, {
          x: Math.max(minX, -next * step),
          duration: 0.5,
          ease: "power2.inOut",
        });
      }
      return next;
    });
  };

  const pad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip bg-cream">
      {/* 1. HERO SECTION (.home-b-hero) */}
      <section id="home-b-hero" className="px-2 sm:px-4 pt-2 sm:pt-3 pb-0">
        <div className="relative bg-linen rounded-t-[15px] pt-24 sm:pt-28 md:pt-36 px-4 sm:px-8 lg:px-14 pb-8 sm:pb-10 md:pb-12 overflow-hidden">
          {/* Animated sweeping route curve + 3 riding pins */}
          <div
            data-mp="scene"
            data-mp-duration="90"
            data-mp-boost="1.5"
            className="absolute -inset-x-6 sm:inset-x-0 top-[285px] sm:top-[275px] md:top-52 pointer-events-none z-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1473 610"
              fill="none"
              data-draw="true"
              data-draw-trigger="load"
              data-draw-duration="4"
              className="w-full h-auto block"
            >
              <path
                data-mp="path"
                opacity="0.4"
                d="M0 608C64.5878 608 226.608 593.301 357.986 534.503C522.21 461.005 610.329 263.512 783.565 238.513C956.8 213.514 1043.92 302.011 1204.64 190.015C1365.36 78.0187 1340.82 0.521451 1472 2.0214"
                strokeWidth="4"
                stroke="#00CC99"
                className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
              />
            </svg>
            <div data-mp="item" data-mp-at="15">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-package.svg" />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-pallet.svg" />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-globe.svg" />
            </div>
          </div>

          <div className="site-container relative z-10 px-0 flex flex-col md:block">
            <div className="contents md:min-h-screen md:flex md:flex-col md:justify-between md:pb-14">
              {/* Hero top heading + trust badges */}
              <div className="order-1 relative z-20 flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-10">
                <div className="max-w-[640px]">
                  <h1 data-text-load-anim="" className="text-display text-coal">
                    Growth systems that land ahead of every target.
                  </h1>
                  <p className="mt-4 sm:mt-6 md:mt-8 text-graphite text-[15px] sm:text-[16px] md:text-[18px] leading-[150%] max-w-[360px]">
                    For over nine years, our strategists and engineers have scaled profitable acquisition pipelines for high-growth brands across 35+ markets.
                  </p>
                  <div className="mt-5 sm:mt-6 md:mt-8">
                    <PrimaryPillButton href="/contact" label="Start a Project" variant="cream" />
                  </div>
                </div>

                <div className="hidden md:flex flex-col gap-6 pt-6 lg:mr-8 max-w-[320px]">
                  <div className="flex items-center gap-4">
                    <TrustBadgeDocumentSvg className="w-[18px] h-auto shrink-0" />
                    <p className="text-[12px] leading-[135%] text-coal">
                      Certified across Google &amp; Meta<br />for performance telemetry
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <TrustBadgeShieldSvg className="w-[18px] h-auto shrink-0 text-coal" />
                    <p className="text-[12px] leading-[135%] text-coal">
                      Your revenue signals<br />100% server-side verified.
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero middle row: Scroll caption */}
              <div className="hidden md:flex order-3 md:mt-16 items-end justify-between relative z-30">
                <div className="text-[12px] tracking-[0.06em] uppercase text-coal">
                  Scroll to discover
                </div>
              </div>
            </div>

            {/* Centerpiece original airplane render floating over the path */}
            <div
              data-scroll-shrink=""
              className="order-2 relative z-20 md:absolute md:top-[45vh] md:-left-[5%] md:-right-[5%] origin-top mt-10 sm:mt-12 md:mt-0 -mb-28 sm:-mb-32 md:mb-0 flex justify-center items-center pointer-events-none"
            >
              <img
                data-fly-in=""
                src={media.heroCenterpiece}
                alt="Top-down view of a commercial airplane with white upper fuselage and mint tail"
                className="w-[140%] sm:w-[125%] md:w-[90%] max-w-none h-auto object-contain select-none"
              />
            </div>

            {/* Hero bottom dual cards (Image parallax card + Marigold raised card) */}
            <div className="order-4 relative z-30 mt-2 sm:mt-4 md:mt-0 md:min-h-[120vh] pb-2 sm:pb-6 md:pb-8 flex flex-col sm:flex-row justify-center items-stretch lg:items-end gap-3.5 md:gap-4">
              <div className="relative w-full sm:w-1/2 lg:w-[450px] min-h-[280px] sm:min-h-[340px] lg:min-h-[450px] rounded-[10px] overflow-hidden bg-coal p-5 sm:p-6 flex flex-col justify-between">
                <img
                  data-parallax-bg=""
                  src={media.splitFeaturePhoto}
                  alt="Cargo pallets beside an aircraft on the airport apron"
                  className="absolute inset-0 w-full h-[118%] -top-[9%] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
                <div className="relative z-10 mt-auto text-cream text-[15px] sm:text-[16px] leading-[145%] max-w-[30ch]">
                  Hundreds of modular ad angles optimized daily, one promise: your pipeline, scaling on schedule.
                </div>
              </div>

              <div
                data-parallax=""
                data-parallax-start="-100"
                className="relative w-full sm:w-1/2 lg:w-[450px] min-h-[280px] sm:min-h-[340px] lg:min-h-[450px] rounded-[10px] bg-marigold text-coal p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
              >
                <p data-text-anim="words" className="text-[17px] sm:text-[19px] leading-[138%] max-w-[26ch]">
                  Paid search, conversion UX, and lifecycle loops working together so high-intent demand never sits idle.
                </p>
                <div className="mt-8 sm:mt-10 flex items-end justify-between gap-4">
                  <span className="text-[12px] tracking-[0.04em] text-coal/80">Catch the edge</span>
                  <MarigoldHubSvg className="w-[120px] sm:w-[150px] h-auto -mb-6 sm:-mb-8 -mr-6 sm:-mr-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT & CLIENT MARQUEE (.home-b-about) */}
      <section id="home-b-about" className="px-2 sm:px-4">
        <div className="relative bg-linen pt-16 sm:pt-24 md:pt-36 pb-14 sm:pb-20 md:pb-28 overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 274 741"
            fill="none"
            data-draw="true"
            className="block absolute left-0 bottom-1/2 w-[24%] sm:w-[18%] lg:w-[16%] opacity-75 lg:opacity-100 pointer-events-none"
          >
            <path
              d="M1.23926 1.8457C204.988 86.7301 490.235 352.968 1.23926 738.846"
              strokeWidth="4"
              stroke="#F0EFE9"
              className="[stroke-width:8] sm:[stroke-width:6] lg:[stroke-width:4]"
            />
          </svg>

          <div className="site-container relative z-10 text-center flex flex-col items-center">
            <SectionLabel text="Who we are" />
            <ScrollRevealStatement
              text="We architect paid acquisition, ship conversion ready landing pages, and track every dollar to net revenue so your brand never wastes budget on guesswork. Across forty digital markets, Axon keeps pipeline growth compounding."
              className="mt-6 sm:mt-8 text-h5 md:text-[1.75rem] leading-[124%] tracking-[-0.02em] text-coal max-w-[680px]"
            />
            <div className="mt-8 sm:mt-10">
              <PrimaryPillButton href="/company" label="Our Agency" variant="cream" />
            </div>
          </div>

          <div className="mt-14 sm:mt-20 md:mt-28 overflow-hidden">
            <div ref={marqueeRef} className="flex w-max gap-1">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.src}-${idx}`}
                  className="w-[136px] sm:w-[190px] lg:w-[230px] h-[96px] sm:h-[144px] lg:h-[180px] shrink-0 rounded-[7px] bg-cream flex items-center justify-center px-5 sm:px-6"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-[66px] h-auto max-h-[42px] object-contain opacity-80 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOLUTIONS SECTION (.home-b-our-solutions) */}
      <section id="solutions" className="px-2 sm:px-4">
        <div className="relative bg-linen rounded-b-[15px] px-4 sm:px-8 lg:px-10 pt-8 lg:pt-10 pb-8 lg:pb-0">
          <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-12 lg:min-h-[110vh]">
            {/* Left column: Heading + Dark Stat Card */}
            <div className="lg:w-[390px] xl:w-[440px] shrink-0 flex flex-col justify-between gap-8 lg:gap-12 pb-2 lg:pb-8">
              <div className="space-y-4 sm:space-y-6">
                <SectionLabel text="A new era of growth" />
                <h2 data-text-anim="" className="text-h3 text-coal max-w-[16ch]">
                  Reliable systems powering global demand.
                </h2>
              </div>

              <div className="w-full lg:max-w-[270px] lg:min-h-[350px] rounded-[7px] bg-coal text-cream p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div
                    data-counter=""
                    data-counter-trigger="view"
                    data-counter-target="$340M+"
                    className="text-stat text-cream"
                  >
                    $340M+
                  </div>
                  <p className="mt-1 text-[13px] text-cream/70">Attributed Revenue Scaled</p>
                </div>

                <div className="mt-6 lg:mt-8 grid grid-cols-2 lg:grid-cols-1 gap-3.5 lg:gap-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <StatRingUsersSvg className="w-10 h-10 sm:w-[54px] sm:h-[54px] shrink-0" />
                    <div>
                      <div
                        data-counter=""
                        data-counter-trigger="view"
                        data-counter-target="1,840"
                        className="text-[16px] sm:text-[18px] font-normal"
                      >
                        1,840
                      </div>
                      <div className="text-[11px] sm:text-[12px] text-cream/60">Active ad experiments</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <StatRingPartnersSvg className="w-10 h-10 sm:w-[54px] sm:h-[54px] shrink-0" />
                    <div>
                      <div
                        data-counter=""
                        data-counter-trigger="view"
                        data-counter-target="74"
                        className="text-[16px] sm:text-[18px] font-normal"
                      >
                        74
                      </div>
                      <div className="text-[11px] sm:text-[12px] text-cream/60">Retained brand partners</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle column: GSAP Staggered Accordion */}
            <div className="lg:w-[34%] flex flex-col justify-center pb-10">
              <div data-stagger-reveal="" className="space-y-6">
                {SOLUTIONS.map((item, idx) => {
                  const isOpen = activeSolution === idx;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveSolution(idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center gap-5 text-left cursor-pointer"
                      >
                        <DiamondBullet
                          className={`w-2.5 h-2.5 shrink-0 transition-colors duration-300 ${
                            isOpen ? "text-marigold" : "text-cream"
                          }`}
                        />
                        <span
                          className={`text-[16px] leading-[140%] transition-colors duration-300 ${
                            isOpen ? "text-coal font-medium" : "text-graphite hover:text-coal"
                          }`}
                        >
                          {item.title}
                        </span>
                      </button>
                      <div
                        ref={(el) => {
                          accordionRefs.current[idx] = el;
                        }}
                        style={{ height: idx === 0 ? "auto" : 0, opacity: idx === 0 ? 1 : 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 pl-7 text-[15px] leading-[155%] text-graphite">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-12">
                <PrimaryPillButton href="/solutions" label="Our Solutions" variant="cream" />
              </div>
            </div>

            {/* Right column: Performance photo card + Curved corner notch gauge box */}
            <div className="lg:w-[34%] w-full grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col justify-between lg:items-end gap-6 lg:gap-8">
              <div className="pt-0 lg:pt-4 w-full flex justify-center lg:justify-end">
                <div
                  style={{ backgroundImage: `url(${media.solutionsPerfBg})` }}
                  className="relative w-full lg:max-w-[350px] min-h-[380px] sm:min-h-[420px] lg:min-h-[450px] rounded-[10px] bg-cover bg-center p-6 flex flex-col justify-between items-center text-cream overflow-hidden shadow-lg"
                >
                  <div className="absolute inset-0 bg-coal/45" />
                  <div className="relative z-10 text-center">
                    <div className="text-[15px] text-cream font-medium">Channel Performance</div>
                    <div className="text-[13px] text-cream/55 mt-0.5">Last 30 Days</div>
                  </div>
                  <div className="relative z-10 w-full my-4">
                    <SolutionsLineChartSvg />
                  </div>
                  <p className="relative z-10 text-[13px] text-cream text-center max-w-[200px] leading-[140%]">
                    Your blended acquisition efficiency is 30% stronger compared to last month
                  </p>
                </div>
              </div>

              {/* Curved corner cream cutout matching .home-our-purpose-space */}
              <div className="relative w-full lg:max-w-[320px] bg-cream rounded-[10px] lg:rounded-none lg:rounded-tl-[10px] p-3 lg:p-0 lg:pt-3 lg:pl-3">
                <CurvedCornerNotch className="hidden lg:block w-[10px] h-[10px] text-cream absolute bottom-0 right-full rotate-90" />
                <CurvedCornerNotch className="hidden lg:block w-[10px] h-[10px] text-cream absolute bottom-full right-0 rotate-90" />

                <div className="rounded-[7px] bg-linen p-5 pb-7 flex flex-col items-center justify-center text-center min-h-[260px] lg:min-h-[290px] h-full">
                  <div className="relative w-[220px] h-[220px] flex items-center justify-center">
                    <SolutionsGaugeSvg className="w-full h-full" />
                    <div
                      data-counter=""
                      data-counter-trigger="view"
                      data-counter-target="12.4k"
                      className="absolute bottom-7 text-[30px] font-medium text-coal tabular-nums"
                    >
                      12.4k
                    </div>
                  </div>
                  <p className="-mt-2 text-[12px] text-coal max-w-[180px] leading-[135%]">
                    Active creative &amp; bidding variants synchronized across global ad markets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROCESS SECTION (#process) */}
      <section id="process" className="py-16 sm:py-24 lg:py-36 bg-cream">
        <div className="site-container">
          <div className="flex flex-col-reverse lg:flex-row justify-between items-start gap-10 lg:gap-14">
            {/* Left sticky layered 3-card stack matching [data-layered="sticky"] */}
            <div className="w-full lg:w-5/12">
              <div
                data-layered="sticky"
                data-layered-peek="30"
                data-layered-shrink="5"
                data-layered-off="991"
                className="flex flex-row gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 lg:overflow-visible lg:pb-0 lg:sticky lg:top-4 lg:min-h-screen lg:flex-col lg:justify-center lg:items-center"
              >
                {/* Layer 1 */}
                <div
                  data-layered-item=""
                  style={{ backgroundImage: `url(${media.process2})` }}
                  className="relative w-[275px] sm:w-[330px] shrink-0 snap-center min-h-[380px] sm:min-h-[430px] lg:w-full lg:max-w-[370px] lg:mx-auto lg:min-h-[480px] rounded-[7px] bg-cover bg-center p-6 sm:p-7 flex flex-col justify-between items-center text-center text-cream overflow-hidden shadow-xl"
                >
                  <div className="absolute inset-0 bg-coal/55" />
                  <p className="relative z-10 text-[14px] sm:text-[15px] leading-[150%] max-w-[280px]">
                    Five clear steps take your pipeline from first audit to steady results on every acquisition channel.
                  </p>
                  <MarigoldHubSvg className="relative z-10 w-[120px] sm:w-[140px] h-auto" />
                  <div className="relative z-10 text-h6 text-cream">Discovery</div>
                </div>

                {/* Layer 2 */}
                <div
                  data-layered-item=""
                  style={{ backgroundImage: `url(${media.process1})` }}
                  className="relative w-[275px] sm:w-[330px] shrink-0 snap-center min-h-[380px] sm:min-h-[430px] lg:w-full lg:max-w-[370px] lg:mx-auto lg:min-h-[480px] rounded-[7px] bg-cover bg-center p-6 sm:p-7 flex flex-col justify-center items-center text-center text-cream overflow-hidden shadow-xl"
                >
                  <div className="absolute inset-0 bg-coal/60" />
                  <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6">
                    <ProcessArcSvg className="w-[220px] sm:w-[260px] max-w-full h-auto" />
                    <p className="text-[15px] sm:text-[16px] leading-[150%] max-w-[310px]">
                      Smart attribution modeling shifts spend toward winning creatives before fatigue costs you margin.
                    </p>
                  </div>
                </div>

                {/* Layer 3 */}
                <div
                  data-layered-item=""
                  style={{ backgroundImage: `url(${media.process3})` }}
                  className="relative w-[275px] sm:w-[330px] shrink-0 snap-center min-h-[380px] sm:min-h-[430px] lg:w-full lg:max-w-[370px] lg:mx-auto lg:min-h-[480px] rounded-[7px] bg-cover bg-center p-6 flex items-center justify-center overflow-hidden shadow-xl"
                >
                  <div className="absolute inset-0 bg-coal/40" />
                  <div className="relative z-10 w-[220px] sm:w-[240px] min-h-[250px] sm:min-h-[280px] rounded-[10px] bg-linen p-5 sm:p-6 flex flex-col justify-between items-center text-center shadow-lg">
                    <div>
                      <div
                        data-counter=""
                        data-counter-trigger="view"
                        data-counter-target="2,850"
                        className="text-h3 text-coal font-normal"
                      >
                        2,850
                      </div>
                      <div className="text-[13px] sm:text-[14px] text-graphite mt-1">Experiments / Quarter</div>
                    </div>
                    <ProcessSparklineSvg className="w-full h-auto" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: 5 scrubbed process steps */}
            <div className="w-full lg:w-6/12">
              <div className="mb-10 md:mb-14">
                <SectionLabel text="Our Process" />
                <h2 data-text-anim="" className="mt-4 text-h1 text-coal">
                  How we work
                </h2>
              </div>

              <div>
                {PROCESS_STEPS.map((step, idx) => {
                  const isLast = idx === PROCESS_STEPS.length - 1;
                  return (
                    <div key={step.number} data-process-step="" className="flex gap-5 sm:gap-7 md:gap-10">
                      <div className="flex flex-col items-center w-[42px] sm:w-[50px] shrink-0">
                        <div
                          data-process-index=""
                          className="w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] rounded-full border-[4px] sm:border-[5px] border-linen bg-linen flex items-center justify-center text-[11px] sm:text-[12px] font-medium text-coal"
                        >
                          {step.number}
                        </div>
                        {!isLast && (
                          <div className="w-px h-[120px] sm:h-[160px] md:h-[220px] bg-linen relative overflow-hidden">
                            <div
                              data-process-line=""
                              className="w-full bg-marigold"
                              style={{ height: "0%" }}
                            />
                          </div>
                        )}
                      </div>

                      <div data-process-content="" className="pb-8 sm:pb-12 flex-1">
                        <h3 className="text-h6 text-coal font-normal">{step.title}</h3>
                        <p className="mt-3 text-[14px] text-graphite leading-[160%] max-w-[450px]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OPERATIONS BANNER (.home-b-operations) */}
      <section id="home-b-operations" className="px-2 sm:px-4 py-3 md:py-4 bg-cream">
        <div className="relative rounded-[15px] overflow-hidden bg-coal text-cream min-h-[580px] sm:min-h-[680px] md:min-h-[760px] flex flex-col justify-between">
          <img
            data-parallax-bg=""
            src={media.operationsBanner}
            alt="Semi-truck driving across an open plain"
            className="absolute inset-0 w-full h-[118%] -top-[9%] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-black/80" />

          {/* Top row: Stats on left, Cream curved cutout notch on top-right */}
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-stretch lg:items-start gap-6 lg:gap-8">
            <div className="w-full lg:w-6/12 max-w-[700px] p-5 sm:p-10 lg:p-14 space-y-6 sm:space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div
                  data-counter=""
                  data-counter-trigger="view"
                  data-counter-target="115+"
                  className="text-h1 text-cream"
                >
                  115+
                </div>
                <p className="text-[13px] sm:text-[14px] text-cream/80 max-w-[260px] leading-[150%]">
                  Direct integrations across ad networks, storefronts, and enterprise CRMs throughout North America and Europe.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div
                  data-counter=""
                  data-counter-trigger="view"
                  data-counter-target="96%"
                  className="text-h1 text-cream"
                >
                  96%
                </div>
                <p className="text-[13px] sm:text-[14px] text-cream/80 max-w-[260px] leading-[150%]">
                  Multi-year client retention measured across every active performance retainer.
                </p>
              </div>
            </div>

            <div className="relative bg-cream text-coal rounded-[12px] lg:rounded-none lg:rounded-bl-[15px] p-5 w-[calc(100%-2rem)] sm:max-w-[300px] mx-auto lg:mx-0 space-y-5">
              <CurvedCornerNotch className="hidden lg:block w-[15px] h-[15px] text-cream absolute top-0 right-full" />
              <CurvedCornerNotch className="hidden lg:block w-[15px] h-[15px] text-cream absolute top-full right-0" />
              <p className="text-[12px] text-graphite leading-[145%]">
                Over nine years of ad spend and conversion telemetry behind every bidding model.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <OperationsSparkline1Svg />
                  <div className="text-right">
                    <div className="text-[16px] font-normal text-coal">98.4%</div>
                    <div className="text-[11px] text-graphite">Signal match accuracy</div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <OperationsSparkline2Svg />
                  <div className="text-right">
                    <div className="text-[16px] font-normal text-coal">+84</div>
                    <div className="text-[11px] text-graphite">Active growth sprints</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle white curved motion path */}
          <div
            data-mp="scene"
            data-mp-duration="50"
            data-mp-boost="1"
            className="relative z-10 w-[101%] -ml-[0.5%] my-6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1476 292"
              fill="none"
              data-draw="true"
              data-draw-duration="2"
              className="w-full h-auto block"
            >
              <path
                data-mp="path"
                opacity="0.4"
                d="M1.5957 290.674C79.7624 187.174 334.696 -15.2258 729.096 3.17424C1222.1 26.1742 1201.6 243.674 1337.6 250.174C1446.4 255.374 1473.6 164.007 1473.6 117.674"
                strokeWidth="4"
                stroke="#F0EFE9"
                className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
              />
            </svg>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-pallet.svg" label="Ad Impression" light />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-sea-freight.svg" label="Landing Page" light />
            </div>
            <div data-mp="item">
              <PathPinMarker iconSrc="/images/cargonic/path-icon-pallet.svg" label="Closed Revenue" light />
            </div>
          </div>

          {/* Bottom copy + trust badges */}
          <div className="relative z-10 p-5 sm:p-10 lg:p-14 flex flex-col items-center text-center gap-6 sm:gap-10">
            <p className="text-h6 text-cream max-w-[640px] leading-[138%]">
              Our attribution engine reads ad spend, creative velocity, and CRM margin data in real time, helping teams pick the winning channel and scale with confidence.
            </p>
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-[12px] sm:text-[13px] text-cream/90">
              <div className="flex items-center gap-3">
                <TrustBadgeGlobeSvg className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
                <span className="text-left leading-[135%]">
                  Google Premier<br />Attribution Partner
                </span>
              </div>
              <div className="flex items-center gap-3">
                <TrustBadgeShieldSvg className="w-5 sm:w-6 h-auto shrink-0" strokeColor="#F0EFE9" />
                <span className="text-left leading-[135%]">
                  Meta Business<br />Conversion Certified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CASE STUDIES INTRO + STACKED CARDS */}
      <section className="pt-14 sm:pt-20 pb-8 sm:pb-10 bg-cream">
        <div className="site-container max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <SectionLabel text="Featured Case Studies" />
              <h2 data-text-anim="" className="text-h3 text-coal max-w-[18ch]">
                Real budgets, real targets. See how we scaled critical growth for ambitious brands.
              </h2>
              <PrimaryPillButton href="/case-studies" label="View All Studies" variant="linen" />
            </div>

            <div className="lg:col-span-6 lg:pl-12">
              <ul className="space-y-3.5 sm:space-y-4">
                {[
                  "Contribution margin bidding optimization",
                  "Real-time server-side attribution and analytics",
                  "Direct integration with Shopify, HubSpot, and Salesforce",
                  "Streamlined landing page experimentation and creative sprints",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3 text-[14px] sm:text-[15px] text-coal pb-3 border-b border-coal/10">
                    <DiamondBullet className="w-2.5 h-2.5 text-marigold shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="home-b-case-studies" className="relative py-8 sm:py-12 md:py-0 bg-cream overflow-hidden">
        {/* Dual full-width sweeping wave SVG lines (#E7E5DC & #00CC99) behind stacked cards */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1512 228"
          fill="none"
          data-draw="true"
          className="block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] sm:w-screen pointer-events-none z-0"
        >
          <path
            d="M0 91.9991C144.333 145.166 497.7 245.599 756.5 221.999C1080 192.499 1078 2 1511.5 2"
            strokeWidth="4"
            stroke="#E7E5DC"
            className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
          />
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1512 228"
          fill="none"
          data-draw="true"
          className="block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] sm:w-screen pointer-events-none z-0"
        >
          <path
            d="M0 135.532C144.333 82.3654 497.7 -18.0679 756.5 5.5321C1080 35.0321 1078 225.531 1511.5 225.531"
            strokeWidth="4"
            stroke="#00CC99"
            className="[stroke-width:8] sm:[stroke-width:6] md:[stroke-width:4]"
          />
        </svg>

        <div className="site-container relative z-10">
          <div className="max-w-[1200px] mx-auto md:min-h-screen md:flex md:flex-col md:justify-center">
            <div
              data-layered="pin"
              data-layered-peek="30"
              data-layered-shrink="10"
              data-layered-pause="10"
              data-layered-off="767"
              className="space-y-5 md:space-y-0"
            >
              {CASE_STUDIES.map((cs, idx) => (
                <article
                  key={cs.slug}
                  data-layered-item=""
                  className="relative rounded-[10px] overflow-hidden bg-coal text-cream min-h-[460px] sm:min-h-[520px] md:min-h-[580px] flex flex-col justify-between p-4 sm:p-5 md:p-6 shadow-2xl"
                >
                  <img
                    src={media[cs.mediaKey]}
                    alt={cs.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/45" />

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:py-2 rounded-[7px] border border-cream/40 backdrop-blur-sm bg-black/20 text-[12px] text-cream w-fit">
                      <img src={CASE_ICONS[idx % CASE_ICONS.length]} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>{cs.category}</span>
                    </div>
                    <p className="text-[13px] sm:text-[14px] text-cream max-w-[300px] sm:text-right leading-[145%]">
                      {cs.metricHighlight}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
                    <div className="w-full md:w-[500px] min-h-[195px] sm:min-h-[240px] rounded-[7px] bg-linen text-coal p-5 sm:p-6 flex flex-col justify-between shadow-xl">
                      <div>
                        <div className="text-[12px] text-graphite">{cs.date}</div>
                        <h3 className="mt-2.5 text-h6 text-coal max-w-[400px]">{cs.title}</h3>
                      </div>
                      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                        <div className="text-[12px] text-coal space-y-1">
                          <div><span className="text-graphite">Client:</span> {cs.client}</div>
                          <div><span className="text-graphite">Industry:</span> {cs.industry}</div>
                        </div>
                        <Link
                          href={`/case-studies/${cs.slug}`}
                          className="inline-flex items-center gap-2 rounded-full bg-cream hover:bg-marigold text-coal px-4 py-2 text-[13px] font-medium transition-colors"
                        >
                          <span>View Case</span>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-end gap-4">
                      <CaseRoutePinSvg className="w-8 h-9 shrink-0" />
                      <div className="text-[12px] text-cream leading-[160%]">
                        <div>{cs.originChannel}</div>
                        <div className="text-cream/85">{cs.destinationOutcome}</div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. LEADERSHIP CAROUSEL (.home-b-leadership) */}
      <section id="home-b-leadership" className="py-16 sm:py-24 md:py-32 bg-cream overflow-hidden">
        <div className="site-container">
          <div className="text-center max-w-[850px] mx-auto flex flex-col items-center gap-6 sm:gap-8">
            <SectionLabel text="Leadership" />
            <h2 data-text-anim="words" className="text-h4 text-coal leading-[125%]">
              Axon executive team combines decades of paid media discipline with a commitment to data engineering and creative craft.
            </h2>
            <PrimaryPillButton href="/leadership" label="Meet the Team" variant="linen" />
          </div>

          <div className="mt-12 sm:mt-16">
            <div className="flex items-center justify-between px-1 mb-5">
              <button
                type="button"
                aria-label="Previous leader"
                onClick={() => shiftTeam(-1)}
                className="w-[34px] h-[34px] rounded-full bg-marigold hover:scale-105 transition-transform text-coal flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 13 12" fill="none" className="w-3.5 h-3.5">
                  <path d="M12.3897 6.54536L12.3897 5.45559L2.11525 5.45063L6.78336 0.782513L6.00067 -0.000180694L1.38812e-05 6.00047L6.00067 12.0011L6.78336 11.2184L2.11524 6.55032L12.3897 6.54536Z" fill="currentColor" />
                </svg>
              </button>

              <div className="text-[12px] text-coal tabular-nums flex items-center gap-1">
                <span>{pad2(teamIndex + 1)}</span>
                <span>/</span>
                <span className="text-graphite">{pad2(TEAM_MEMBERS.length)}</span>
              </div>

              <button
                type="button"
                aria-label="Next leader"
                onClick={() => shiftTeam(1)}
                className="w-[34px] h-[34px] rounded-full bg-marigold hover:scale-105 transition-transform text-coal flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 13 12" fill="none" className="w-3.5 h-3.5">
                  <path d="M0 6.54536L0 5.45559L10.2744 5.45063L5.60629 0.782513L6.38898 -0.000180694L12.3896 6.00047L6.38898 12.0011L5.60629 11.2184L10.2744 6.55032L0 6.54536Z" fill="currentColor" />
                </svg>
              </button>
            </div>

            <div ref={teamViewportRef} className="overflow-hidden cursor-grab">
              <div ref={teamTrackRef} className="flex gap-4">
                {TEAM_MEMBERS.map((member) => (
                  <div
                    key={member.id}
                    className="w-[270px] sm:w-[330px] lg:w-[440px] shrink-0 rounded-[15px] bg-linen overflow-hidden flex flex-col justify-between"
                  >
                    <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-h6 text-coal">{member.name}</h3>
                        <p className="text-[13px] sm:text-[14px] text-graphite mt-0.5">{member.role}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Read bio for ${member.name}`}
                        onClick={() => setSelectedMember(member)}
                        className="w-[34px] h-[34px] rounded-full bg-marigold text-coal flex items-center justify-center hover:scale-110 transition-transform shrink-0 cursor-pointer"
                      >
                        <svg viewBox="0 0 8 8" fill="none" className="w-2.5 h-2.5">
                          <path d="M3.64706 8V4.35294H0V3.64706H3.64706V0H4.35294V3.64706H8V4.35294H4.35294V8H3.64706Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                    <div className="pt-2 flex justify-center items-end overflow-hidden h-[250px] sm:h-[300px] md:h-[340px]">
                      <img
                        src={media[member.mediaKey]}
                        alt={member.name}
                        draggable={false}
                        className="w-[85%] max-w-[85%] h-full object-contain object-bottom select-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. OPEN POSITIONS (.home-b-open-positions) */}
      <section id="home-b-open-positions" className="py-14 sm:py-20 bg-cream">
        <div className="site-container max-w-[1200px]">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6 sm:gap-8 mb-10 sm:mb-14">
            <SectionLabel text="Open Positions" />
            <p data-text-anim="words" className="text-h6 text-coal max-w-[540px] leading-[138%]">
              We are hiring across paid media, conversion design, and analytics. Find a role where your work moves real revenue every day.
            </p>
          </div>

          <div className="space-y-3">
            {OPEN_POSITIONS.slice(0, 2).map((role) => (
              <Link
                key={role.slug}
                href={`/careers/${role.slug}`}
                data-arrow-card=""
                className="group block rounded-[10px] bg-linen p-5 sm:p-6 md:p-8 hover:bg-linen/80 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 sm:gap-8">
                  <div className="lg:w-4/12">
                    <h3 className="text-h6 text-coal max-w-[260px]">{role.title}</h3>
                  </div>

                  <div className="lg:w-6/12 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[12px]">
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Department:</span>
                      <span className="text-coal">{role.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Work Model:</span>
                      <span className="text-coal">{role.workModel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Location:</span>
                      <span className="text-coal">{role.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Experience:</span>
                      <span className="text-coal">{role.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Type:</span>
                      <span className="text-coal">{role.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-graphite">Salary Range:</span>
                      <span className="text-coal">{role.salary}</span>
                    </div>
                  </div>

                  <div className="lg:w-1/12 flex lg:justify-end">
                    <span className="w-[34px] h-[34px] rounded-full bg-marigold text-coal flex items-center justify-center overflow-hidden">
                      <svg data-arrow-icon="" viewBox="0 0 13 12" fill="none" className="w-3 h-3">
                        <path d="M0 6.54536L0 5.45559L10.2744 5.45063L5.60629 0.782513L6.38898 -0.000180694L12.3896 6.00047L6.38898 12.0011L5.60629 11.2184L10.2744 6.55032L0 6.54536Z" fill="currentColor" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-graphite max-w-[440px]">{role.summary}</p>
                  <div className="flex items-center gap-3 text-[12px]">
                    <span className="text-graphite">Application Deadline</span>
                    <span className="px-4 py-1.5 rounded-[15px] bg-cream text-graphite">{role.deadline}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-5 text-center">
            <span className="text-[13px] text-graphite">+{OPEN_POSITIONS.length} More positions open</span>
            <PrimaryPillButton href="/careers" label="Careers" variant="linen" />
          </div>
        </div>
      </section>

      {/* 9. BENTO GRID (.home-b-get-started) */}
      <section id="home-b-get-started" className="py-12 sm:py-16 md:py-24 bg-cream">
        <div className="site-container max-w-[1200px]">
          <div data-pop-grid="" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.8fr_1fr_0.8fr] gap-4">
            {/* Left column */}
            <div className="flex flex-col gap-4">
              <div className="rounded-[10px] bg-marigold p-5 flex items-center gap-4">
                <BentoTopLeftPlaneSvg className="w-[46px] h-[46px] sm:w-[54px] sm:h-[54px] shrink-0" />
                <p className="text-[14px] text-coal leading-[140%] max-w-[26ch]">
                  Priority media testing and landing page launches, from brief to live scale.
                </p>
              </div>

              <div className="relative rounded-[10px] overflow-hidden bg-coal text-cream flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] p-6 sm:p-8 flex flex-col justify-end items-center text-center">
                <img
                  src={media.bentoLeftTall}
                  alt="Repeat growth partners"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="relative z-10">
                  <div
                    data-counter=""
                    data-counter-trigger="view"
                    data-counter-target="18.5k"
                    className="text-display-xl text-cream leading-none"
                  >
                    18.5k
                  </div>
                  <p className="mt-2 text-[14px] text-cream">Creative Variants Launched</p>
                </div>
              </div>
            </div>

            {/* Middle column */}
            <div className="rounded-[10px] bg-linen min-h-[460px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-between overflow-hidden">
              <div className="p-6 sm:p-7 md:p-8 relative">
                <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-[64px] md:h-[64px] rounded-full bg-marigold flex items-center justify-center absolute top-5 right-5">
                  <MarigoldHubSvg className="w-5 sm:w-6 h-auto" />
                </div>
                <h3 className="text-[18px] sm:text-[19px] text-coal pr-16">Proactive campaign alerts</h3>
                <ul className="mt-5 sm:mt-6 space-y-3 sm:space-y-3.5">
                  {[
                    "CPA spike alerts in real time",
                    "Creative fatigue flagged instantly",
                    "Budget shifts planned automatically",
                    "Dedicated strategist already on the fix",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[13px] sm:text-[14px] text-coal">
                      <span data-checklist-icon="" className="text-cream transition-colors">
                        <DiamondBullet className="w-2.5 h-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-2 pb-0">
                <BentoMiddleChartSvg className="w-full h-auto" />
              </div>
            </div>

            {/* Right column */}
            <div className="md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex lg:flex-col gap-4">
              <div className="relative rounded-[10px] overflow-hidden bg-coal text-cream flex-1 min-h-[220px] sm:min-h-[260px] p-6 sm:p-7 flex flex-col justify-end">
                <img
                  src={media.bentoRightTop}
                  alt="Signal verified server telemetry"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="relative z-10 flex items-center gap-4">
                  <BentoSignalRingsSvg />
                  <div>
                    <div className="text-[13px] font-medium text-cream">Signal Verified</div>
                    <p className="text-[12px] text-cream/65 max-w-[200px] leading-[135%] mt-0.5">
                      Server-side conversion API synced with CRM revenue
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[10px] bg-coal text-cream min-h-[220px] sm:min-h-[260px] p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div
                    data-counter=""
                    data-counter-trigger="view"
                    data-counter-target="1.4k"
                    className="text-h3 text-cream"
                  >
                    1.4k
                  </div>
                  <span className="w-6 h-6 rounded-full bg-marigold text-coal flex items-center justify-center">
                    <svg viewBox="0 0 13 12" fill="none" className="w-2.5 h-2.5">
                      <path d="M0 6.54536L0 5.45559L10.2744 5.45063L5.60629 0.782513L6.38898 -0.000180694L12.3896 6.00047L6.38898 12.0011L5.60629 11.2184L10.2744 6.55032L0 6.54536Z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <span className="text-[12px] text-linen">Experiments / Week</span>
                  <BentoBarChartSvg className="w-[130px] h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM BIO MODAL matching .team-member-card-popup */}
      {selectedMember && (
        <div
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-linen text-coal rounded-[15px] max-w-[880px] w-full max-h-[90dvh] overflow-y-auto flex flex-col md:flex-row relative shadow-2xl"
          >
            <div className="md:w-[370px] h-[250px] sm:h-[300px] md:h-auto shrink-0 relative bg-cream/60">
              <img
                src={media[selectedMember.mediaKey]}
                alt={selectedMember.name}
                className="w-full h-full object-contain object-bottom pt-6"
              />
            </div>
            <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-5 sm:gap-6 flex-1">
              <div>
                <div className="text-[14px] text-graphite">{selectedMember.role}</div>
                <h3 className="mt-1 text-h4 text-coal">{selectedMember.name}</h3>
                <p className="mt-5 text-[16px] text-graphite leading-[160%]">{selectedMember.bio}</p>
              </div>
              <a
                href={`mailto:${selectedMember.email}`}
                className="text-[18px] text-coal hover:text-graphite transition-colors w-fit"
              >
                {selectedMember.email}
              </a>
            </div>
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedMember(null)}
              className="absolute right-4 top-4 w-10 h-10 rounded-full bg-cream flex items-center justify-center text-coal hover:bg-marigold transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5">
                <path d="M10.3537 11.2686L5.63343 6.54837L0.913162 11.2686L-0.000437573 10.355L4.71983 5.63477L-0.000437573 0.9145L0.913162 0.000900049L5.63343 4.72117L10.3537 0.000900049L11.2673 0.9145L6.54703 5.63477L11.2673 10.355L10.3537 11.2686Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
