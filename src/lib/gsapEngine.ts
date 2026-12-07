import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Draggable } from "gsap/Draggable";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

export function registerGsapPlugins() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, Draggable, CustomEase);
  CustomEase.create("kovaCurve", "M0,0 C0.625,0.05 0,1 1,1");
  CustomEase.create("kovaTextSnap", "M0,0 C0.6,-0.28 0.735,0.045 1,1");
  CustomEase.create("kovaFlyEase", "M0,0 C0.2,0.7 0.2,1 1,1");
  CustomEase.create("kovaPopEase", "M0,0 C0.175,0.885 0.32,1.275 1,1");
  registered = true;
}

/**
 * Splits an element's text into wrapped <span> units (chars or words) safely and returns them + revert fn.
 */
function splitElementText(el: HTMLElement, mode: "chars" | "words"): { nodes: HTMLElement[]; revert: () => void } {
  const original = el.innerHTML;
  const rawText = el.textContent || "";
  el.textContent = "";

  const nodes: HTMLElement[] = [];
  const words = rawText.split(/(\s+)/);

  words.forEach((part) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      el.appendChild(document.createTextNode(part));
      return;
    }

    if (mode === "words") {
      const span = document.createElement("span");
      span.style.display = "inline-block";
      span.textContent = part;
      el.appendChild(span);
      nodes.push(span);
    } else {
      const wordWrap = document.createElement("span");
      wordWrap.style.display = "inline-block";
      wordWrap.style.whiteSpace = "nowrap";
      for (const ch of part) {
        const span = document.createElement("span");
        span.style.display = "inline-block";
        span.textContent = ch;
        wordWrap.appendChild(span);
        nodes.push(span);
      }
      el.appendChild(wordWrap);
    }
  });

  return {
    nodes,
    revert: () => {
      el.innerHTML = original;
    },
  };
}

export function initHeaderScrollHide(header: HTMLElement | null, offset = 120) {
  if (!header) return () => {};
  registerGsapPlugins();
  let hidden = false;

  const hide = () => {
    if (hidden) return;
    hidden = true;
    gsap.to(header, { yPercent: -200, duration: 0.45, ease: "none", overwrite: true });
  };

  const show = () => {
    if (!hidden) return;
    hidden = false;
    gsap.to(header, { yPercent: 0, duration: 0.45, ease: "none", overwrite: true });
  };

  const st = ScrollTrigger.create({
    start: offset,
    end: "max",
    onUpdate: (self) => (self.direction === 1 ? hide() : show()),
    onLeaveBack: show,
  });

  header.addEventListener("focusin", show);
  return () => {
    st.kill();
    header.removeEventListener("focusin", show);
  };
}

export function initTextRevealAnimations(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => {};

  const cleanups: Array<() => void> = [];

  // Load-triggered text reveal ([data-text-load-anim])
  gsap.utils.toArray<HTMLElement>("[data-text-load-anim]", scope).forEach((el) => {
    const mode = el.getAttribute("data-text-load-anim") === "words" ? "words" : "chars";
    const { nodes, revert } = splitElementText(el, mode);
    const tween = gsap.fromTo(
      nodes,
      { opacity: 0, color: "#00cc99" },
      {
        opacity: 1,
        clearProps: "color",
        duration: mode === "words" ? 0.7 : 0.4,
        delay: 0.15,
        stagger: { each: 0.02, from: "edges" },
        ease: "kovaTextSnap",
      }
    );
    cleanups.push(() => {
      tween.kill();
      revert();
    });
  });

  // Scroll-triggered text reveal ([data-text-anim])
  gsap.utils.toArray<HTMLElement>("[data-text-anim]", scope).forEach((el) => {
    const mode = el.getAttribute("data-text-anim") === "words" ? "words" : "chars";
    const { nodes, revert } = splitElementText(el, mode);
    const tween = gsap.fromTo(
      nodes,
      { opacity: 0, color: "#00cc99" },
      {
        opacity: 1,
        clearProps: "color",
        duration: mode === "words" ? 0.7 : 0.4,
        stagger: mode === "words" ? { each: 0.02, from: "edges" } : { amount: 1.0, from: "start" },
        ease: "kovaTextSnap",
        paused: true,
      }
    );
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 95%",
      once: true,
      onEnter: () => tween.play(),
    });
    cleanups.push(() => {
      st.kill();
      tween.kill();
      revert();
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initFlyInAndShrink(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = gsap.context(() => {
    if (reduce) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

        gsap.utils.toArray<HTMLElement>("[data-fly-in]", scope).forEach((el) => {
          if (isDesktop) {
            gsap.fromTo(el, { yPercent: 35 }, { yPercent: 0, duration: 3, ease: "kovaFlyEase" });
          } else {
            gsap.fromTo(
              el,
              { yPercent: 12, scale: 0.94, opacity: 0.6 },
              { yPercent: 0, scale: 1, opacity: 1, duration: 1.9, ease: "kovaFlyEase" }
            );
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-scroll-shrink]", scope).forEach((el) => {
          const triggerEl = isDesktop ? el : el.closest("section") || el;
          gsap.fromTo(
            el,
            { y: 0, scale: 1 },
            {
              y: isDesktop ? -200 : -65,
              scale: isDesktop ? 0.64 : 0.72,
              ease: "none",
              scrollTrigger: {
                trigger: triggerEl,
                start: isDesktop ? "top bottom" : "top top",
                end: isDesktop ? "bottom top" : "60% top",
                scrub: isDesktop ? 0.8 : 0.6,
              },
            }
          );
        });
      }
    );
  }, scope);

  return () => ctx.revert();
}

export function initParallaxEffects(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => {};

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

        gsap.utils.toArray<HTMLElement>("[data-parallax-bg]", scope).forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: isDesktop ? -8.3333 : -5 },
            {
              yPercent: isDesktop ? 8.3333 : 5,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
          const startY = parseFloat(el.dataset.parallaxStart || "-100");
          const mobileY = startY * 0.24;
          gsap.fromTo(
            el,
            { y: isDesktop ? startY : mobileY },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: isDesktop ? "center top" : "center 35%",
                scrub: 0.8,
              },
            }
          );
        });
      }
    );
  }, scope);

  return () => ctx.revert();
}

export function initPopGridAndStagger(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => {};

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-pop-grid]", scope).forEach((grid) => {
      const children = gsap.utils.toArray<HTMLElement>(grid.children);
      if (!children.length) return;
      gsap.fromTo(
        children,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.05,
          stagger: { each: 0.1, from: "center" },
          ease: "kovaPopEase",
          scrollTrigger: {
            trigger: grid,
            start: "top 92%",
            once: true,
          },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-stagger-reveal]", scope).forEach((list) => {
      const children = gsap.utils.toArray<HTMLElement>(list.children);
      if (!children.length) return;
      gsap.fromTo(
        children,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: list,
            start: "top 92%",
            once: true,
          },
        }
      );
    });
  }, scope);

  return () => ctx.revert();
}

export function initStatCounters(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elements = gsap.utils.toArray<HTMLElement>("[data-counter]", scope);
  const cleanups: Array<() => void> = [];

  elements.forEach((el) => {
    const text = (el.dataset.counterTarget || el.textContent || "").trim();
    const match = text.match(/^(\D*)([\d.,]+)(.*)$/);
    if (!match) return;

    const [, prefix, raw, suffix] = match;
    const hasCommas = raw.includes(",");
    const targetVal = parseFloat(raw.replace(/,/g, ""));
    const decimals = (raw.split(".")[1] || "").length;
    const duration = parseFloat(el.dataset.counterDuration || "1.4");

    const format = (v: number) => {
      let n = v.toFixed(decimals);
      if (hasCommas) n = n.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return `${prefix}${n}${suffix}`;
    };

    const state = { v: targetVal };
    const runCount = () => {
      gsap.fromTo(
        state,
        { v: 0 },
        {
          v: targetVal,
          duration: reduce ? 0 : duration,
          ease: "kovaCurve",
          overwrite: true,
          onUpdate: () => {
            el.textContent = format(state.v);
          },
        }
      );
    };

    el.style.cursor = "pointer";
    el.style.fontVariantNumeric = "tabular-nums";
    el.addEventListener("click", runCount);

    let st: ScrollTrigger | null = null;
    if (el.dataset.counterTrigger === "view" && !reduce) {
      el.textContent = format(0);
      st = ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: runCount,
      });
    }

    cleanups.push(() => {
      el.removeEventListener("click", runCount);
      st?.kill();
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initDrawSvgs(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = gsap.utils.toArray<SVGElement>("[data-draw]", scope);
  const triggers: ScrollTrigger[] = [];
  const tweens: gsap.core.Tween[] = [];

  targets.forEach((svg) => {
    const outer = svg.parentElement?.closest("[data-draw]");
    if (outer && svg.matches("path, line, polyline, polygon, rect, circle, ellipse")) return;

    const paths = (
      svg.matches("path, line, polyline, polygon, rect, circle, ellipse")
        ? [svg as unknown as SVGGeometryElement]
        : gsap.utils.toArray<SVGGeometryElement>("path, line, polyline, polygon, rect, circle, ellipse", svg)
    ).filter((shape) => {
      const style = getComputedStyle(shape);
      return style.stroke && style.stroke !== "none" && parseFloat(style.strokeWidth) > 0;
    });

    if (!paths.length) return;

    const report = (progress: number) => {
      svg.dispatchEvent(new CustomEvent("kova:draw", { bubbles: true, detail: { progress } }));
    };

    if (reduce) {
      report(1);
      return;
    }

    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });

    const rawDur = svg.getAttribute("data-draw-duration");
    const duration = rawDur && !isNaN(parseFloat(rawDur)) ? Math.max(0.1, parseFloat(rawDur)) : 2;
    const delay = Math.max(0, parseFloat(svg.getAttribute("data-draw-delay") || "0") || 0);
    const stagger = Math.max(0, parseFloat(svg.getAttribute("data-draw-stagger") || "0") || 0);
    const triggerMode = svg.getAttribute("data-draw-trigger") || "view";
    const eased = gsap.parseEase("power3.inOut");

    const tween = gsap.to(paths, {
      strokeDashoffset: 0,
      duration,
      delay,
      stagger,
      ease: "power3.inOut",
      paused: true,
      onUpdate() {
        report(eased(this.progress()));
      },
      onComplete() {
        report(1);
      },
    });
    tweens.push(tween);

    if (triggerMode === "load") {
      tween.play();
    } else {
      triggers.push(
        ScrollTrigger.create({
          trigger: svg,
          start: svg.getAttribute("data-draw-start") || "top 88%",
          once: true,
          onEnter: () => tween.play(),
        })
      );
    }
  });

  return () => {
    triggers.forEach((st) => st.kill());
    tweens.forEach((t) => t.kill());
  };
}

/**
 * Extends open SVG paths at both ends so looping pins enter and exit cleanly off-screen.
 */
function buildRunwayPath(pathEl: SVGPathElement, reach: number) {
  try {
    const raw = MotionPathPlugin.getRawPath(pathEl);
    if (!raw.length) return null;
    const first = raw[0];
    const last = raw[raw.length - 1];
    const sx = first[0];
    const sy = first[1];
    const ex = last[last.length - 2];
    const ey = last[last.length - 1];
    if ((last as unknown as { closed?: boolean }).closed || (raw.length === 1 && Math.hypot(ex - sx, ey - sy) < 0.5)) {
      return null;
    }

    const measured = raw.map((seg) => seg.slice()) as ReturnType<typeof MotionPathPlugin.getRawPath> & {
      totalLength?: number;
    };
    MotionPathPlugin.cacheRawPathMeasurements(measured);
    const length = measured.totalLength || 0;
    if (!length) return null;

    const m = pathEl.getScreenCTM();
    const scale = m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1 : 1;
    const run = reach / scale;
    const e = Math.min(0.01, 1 / length);

    const a = MotionPathPlugin.getPositionOnPath(measured, 0);
    const b = MotionPathPlugin.getPositionOnPath(measured, e);
    const c = MotionPathPlugin.getPositionOnPath(measured, 1 - e);
    const d = MotionPathPlugin.getPositionOnPath(measured, 1);

    const ul = Math.hypot(a.x - b.x, a.y - b.y);
    const vl = Math.hypot(d.x - c.x, d.y - c.y);
    if (!ul || !vl) return null;

    const ux = (a.x - b.x) / ul;
    const uy = (a.y - b.y) / ul;
    const vx = (d.x - c.x) / vl;
    const vy = (d.y - c.y) / vl;

    const out = raw.map((seg) => seg.slice());
    const lx = sx + ux * run;
    const ly = sy + uy * run;
    out[0] = [lx, ly, lx - (ux * run) / 3, ly - (uy * run) / 3, lx - (ux * run * 2) / 3, ly - (uy * run * 2) / 3].concat(
      out[0]
    );
    out[out.length - 1].push(
      ex + (vx * run) / 3,
      ey + (vy * run) / 3,
      ex + (vx * run * 2) / 3,
      ey + (vy * run * 2) / 3,
      ex + vx * run,
      ey + vy * run
    );

    const ghost = document.createElementNS("http://www.w3.org/2000/svg", "path");
    gsap.set(ghost, {
      visibility: "hidden",
      attr: {
        d: MotionPathPlugin.rawPathToString(out as Parameters<typeof MotionPathPlugin.rawPathToString>[0]),
        fill: "none",
        transform: pathEl.getAttribute("transform") || "",
      },
    });
    pathEl.after(ghost);
    return { el: ghost, lead: run, length, total: length + run * 2 };
  } catch {
    return null;
  }
}

export function initMotionPaths(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scenes = gsap.utils.toArray<HTMLElement>('[data-mp="scene"]', scope);
  const cleanups: Array<() => void> = [];

  scenes.forEach((scene) => {
    const ridePath = scene.querySelector<SVGPathElement>('[data-mp="path"]');
    const drawEl = Array.from(scene.querySelectorAll<SVGElement>("[data-draw]")).find(
      (el) => !el.closest('[data-mp="item"]') && (ridePath ? el === ridePath || el.contains(ridePath) : true)
    );

    let drawn = !reduce && drawEl ? 0 : 1;
    let currentItems: Array<{ el: HTMLElement; at: number; shown: boolean }> = [];

    const reveal = () => {
      currentItems.forEach((entry) => {
        if (entry.shown || drawn <= 0 || entry.at > drawn + 0.02) return;
        entry.shown = true;
        gsap.to(entry.el, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" });
      });
    };

    const onDraw = (e: Event) => {
      const ce = e as CustomEvent<{ progress: number }>;
      if (e.target !== drawEl) return;
      drawn = Math.max(drawn, ce.detail?.progress ?? 0);
      reveal();
    };

    if (drawEl) {
      scene.addEventListener("kova:draw", onDraw);
    }

    let ctx: gsap.Context | null = null;
    let savedProgress: number | null = null;
    let loopTl: gsap.core.Timeline | null = null;

    const build = () => {
      if (loopTl) savedProgress = loopTl.progress();
      if (ctx) ctx.revert();
      loopTl = null;

      ctx = gsap.context(() => {
        const pathEl = scene.querySelector<SVGPathElement>('[data-mp="path"]');
        const items = gsap.utils
          .toArray<HTMLElement>('[data-mp="item"]', scene)
          .filter((el) => el.closest('[data-mp="scene"]') === scene);
        if (!pathEl || !items.length) return;

        const duration = parseFloat(scene.dataset.mpDuration || "50");
        const boost = gsap.utils.clamp(0, 4, parseFloat(scene.dataset.mpBoost || "1.2"));

        if (getComputedStyle(scene).position === "static") gsap.set(scene, { position: "relative" });
        gsap.set(items, { position: "absolute", top: 0, left: 0, right: "auto", bottom: "auto", margin: 0 });

        const riders = items.map((el, idx) => {
          const atAttr = el.dataset.mpAt;
          const at = atAttr !== undefined && atAttr !== "" ? gsap.utils.clamp(0, 100, parseFloat(atAttr)) / 100 : null;
          return { el, at, idx };
        });

        const maxReach = Math.max(
          ...riders.map((r) => Math.hypot(r.el.offsetWidth || 100, r.el.offsetHeight || 60) + 20)
        );
        const lane = buildRunwayPath(pathEl, maxReach);
        const ride = lane ? lane.el : pathEl;

        const spread = riders.filter((r) => r.at === null);
        currentItems = riders.map((r) => {
          const baseAt = r.at !== null ? r.at : spread.indexOf(r) / Math.max(1, spread.length);
          return { el: r.el, at: baseAt, shown: drawn >= 1 };
        });

        const tl = gsap.timeline({ repeat: -1, paused: reduce, defaults: { ease: "none" } });
        riders.forEach((r, idx) => {
          const baseAt = r.at !== null ? r.at : spread.indexOf(r) / Math.max(1, spread.length);
          const start = lane ? (lane.lead + baseAt * lane.length) / lane.total : baseAt;
          if (drawn < 1) {
            gsap.set(r.el, { autoAlpha: 0, scale: 0.6 });
          }
          tl.to(
            r.el,
            {
              motionPath: {
                path: ride,
                align: ride,
                alignOrigin: [0.5, 1],
                offsetY: 18,
                start,
                end: reduce ? start : start + 1,
              },
              duration,
              immediateRender: true,
            },
            0
          );
          if (!drawEl && !reduce) {
            gsap.fromTo(
              r.el,
              { autoAlpha: 0, scale: 0.65 },
              { autoAlpha: 1, scale: 1, duration: 0.55, delay: 0.35 + idx * 0.25, ease: "back.out(1.7)" }
            );
          }
        });

        if (savedProgress !== null) tl.progress(savedProgress);
        if (!reduce) tl.play();
        loopTl = tl;

        let tick: ((time: number, dt: number) => void) | null = null;
        if (!reduce && boost > 0) {
          const view = ScrollTrigger.create({ trigger: scene, start: "top bottom", end: "bottom top" });
          const cap = 1 + 30 * boost;
          let speed = 0;
          let pace = 1;

          tick = (_time: number, dt: number) => {
            const rawV = view.getVelocity();
            const v = Math.abs(rawV) > 30000 ? 0 : rawV;
            const f = dt / 16.667;
            speed += (v - speed) * (1 - Math.pow(0.65, f));
            const targetPace = view.isActive
              ? gsap.utils.clamp(-cap, cap, 1 + (speed / 100) * boost)
              : 1;
            pace += (targetPace - pace) * (1 - Math.pow(0.8, f));
            if (pace < 0 && tl.totalTime() < tl.duration() * 2) {
              tl.totalTime(tl.totalTime() + tl.duration() * 1000);
            }
            tl.timeScale(Math.abs(pace) < 0.001 ? 0.001 : pace);
          };
          gsap.ticker.add(tick);
        }

        reveal();

        return () => {
          if (tick) gsap.ticker.remove(tick);
          if (lane) lane.el.remove();
        };
      }, scene);
    };

    const rafId = requestAnimationFrame(() => build());

    let lastWidth = window.innerWidth;
    let rebuildCall: gsap.core.Tween | null = null;
    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      rebuildCall?.kill();
      rebuildCall = gsap.delayedCall(0.15, () => {
        build();
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("resize", onResize);

    const safety = gsap.delayedCall(4.5, () => {
      if (drawn < 1) {
        drawn = 1;
        reveal();
      }
    });

    cleanups.push(() => {
      cancelAnimationFrame(rafId);
      safety.kill();
      rebuildCall?.kill();
      window.removeEventListener("resize", onResize);
      if (drawEl) scene.removeEventListener("kova:draw", onDraw);
      ctx?.revert();
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export function initLayeredStack(scope: HTMLElement) {
  registerGsapPlugins();
  const hosts = gsap.utils.toArray<HTMLElement>("[data-layered]", scope);
  const mm = gsap.matchMedia();

  hosts.forEach((host) => {
    const items = gsap.utils.toArray<HTMLElement>("[data-layered-item]", host);
    const n = items.length;
    if (n < 2) return;

    const mode = host.getAttribute("data-layered") || "pin";
    const isPin = mode === "pin";
    const isSticky = mode === "sticky";
    const peek = parseFloat(host.dataset.layeredPeek || "30");
    const shrink = parseFloat(host.dataset.layeredShrink || "5") / 100;
    const pause = parseFloat(host.dataset.layeredPause || "0");
    const offWidth = parseFloat(host.dataset.layeredOff || "767");
    const section = host.closest("section") || host;
    const STEP = 100;

    mm.add(`(min-width: ${offWidth + 1}px) and (prefers-reduced-motion: no-preference)`, () => {
      gsap.set(host, {
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gridTemplateRows: "auto",
        overflow: "visible",
      });

      items.forEach((el, i) => {
        const narrow = el.offsetWidth > 0 && el.offsetWidth < host.clientWidth - 1;
        gsap.set(el, {
          gridArea: "1 / 1 / 2 / 2",
          position: "relative",
          top: "auto",
          left: "auto",
          width: narrow ? el.offsetWidth : "100%",
          justifySelf: "center",
          zIndex: i + 1,
          marginTop: i * peek,
          marginBottom: (n - 1 - i) * peek,
          transformOrigin: "50% 0%",
        });
      });

      const frame = () => {
        if (isPin) return window.innerHeight;
        if (isSticky) return window.innerHeight - (parseFloat(String(gsap.getProperty(host, "top"))) || 0);
        return host.offsetHeight;
      };

      const restsAt = (i: number) => {
        const base = isPin ? host.getBoundingClientRect().top - section.getBoundingClientRect().top : 0;
        return base + i * peek;
      };

      const total = pause + (n - 1) * (STEP + pause);
      const tl = gsap.timeline({
        scrollTrigger: isPin
          ? {
              trigger: section,
              start: "top top",
              end: () => `+=${(total * window.innerHeight) / 100}`,
              pin: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
            }
          : isSticky
            ? {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5,
                invalidateOnRefresh: true,
              }
            : {
                trigger: host,
                start: "top center",
                end: "bottom top",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
      });

      items.forEach((el, i) => {
        if (i === 0) return;
        const at = pause + (i - 1) * (STEP + pause);
        tl.fromTo(
          el,
          { y: () => frame() - restsAt(i) },
          { y: 0, duration: STEP, ease: "kovaCurve", immediateRender: true },
          at
        );
        for (let j = 0; j < i; j++) {
          tl.fromTo(
            items[j],
            { scale: 1 - shrink * (i - 1 - j) },
            { scale: 1 - shrink * (i - j), duration: STEP, ease: "kovaCurve" },
            at
          );
        }
      });

      if (tl.duration() < total) tl.to({}, { duration: total - tl.duration() });
    });
  });

  return () => mm.revert();
}

export function initProcessStepsScroll(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = gsap.utils.toArray<HTMLElement>("[data-process-step]", scope);
  if (!items.length) return () => {};

  const ctx = gsap.context(() => {
    items.forEach((item) => {
      const badge = item.querySelector<HTMLElement>("[data-process-index]");
      const content = item.querySelector<HTMLElement>("[data-process-content]");
      const line = item.querySelector<HTMLElement>("[data-process-line]");

      if (reduce) {
        if (badge) gsap.set(badge, { backgroundColor: "#00cc99", borderColor: "#84dfc5" });
        if (content) gsap.set(content, { opacity: 1 });
        if (line) gsap.set(line, { height: "100%" });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        },
      });

      if (badge) {
        tl.fromTo(
          badge,
          { backgroundColor: "#e7e5dc", borderColor: "#e7e5dc" },
          { backgroundColor: "#00cc99", borderColor: "#84dfc5", duration: 1, ease: "power2.inOut" },
          0
        );
      }
      if (content) {
        tl.fromTo(content, { opacity: 0.25 }, { opacity: 1, duration: 1, ease: "power2.inOut" }, 0);
      }
      if (line) {
        tl.fromTo(line, { height: "0%" }, { height: "100%", duration: 1, ease: "power2.inOut" }, 0);
      }
    });

    gsap.utils.toArray<HTMLElement>("[data-checklist-icon]", scope).forEach((icon) => {
      if (reduce) return;
      gsap.to(icon, {
        color: "#00cc99",
        duration: 1,
        ease: "none",
        scrollTrigger: {
          trigger: icon,
          start: "top center",
          end: "bottom center",
          scrub: 0.8,
        },
      });
    });
  }, scope);

  return () => ctx.revert();
}

export function initScrollTextHighlight(scope: HTMLElement) {
  registerGsapPlugins();
  const blocks = gsap.utils.toArray<HTMLElement>("[data-text-reveal]", scope);
  const triggers: ScrollTrigger[] = [];

  blocks.forEach((block) => {
    const words = gsap.utils.toArray<HTMLElement>("[data-word]", block);
    if (!words.length) return;

    const tl = gsap.fromTo(words, { opacity: 0.24 }, { opacity: 1, stagger: 0.08, ease: "none" });

    triggers.push(
      ScrollTrigger.create({
        trigger: block,
        start: "top 82%",
        end: "bottom 55%",
        scrub: 0.4,
        animation: tl,
      })
    );
  });

  return () => triggers.forEach((t) => t.kill());
}

/**
 * Attaches GSAP hover animations matching Webflow IX3:
 * - [data-arrow-card]: shoots [data-arrow-icon] right & resets from left
 * - [data-nav-flash]: character color flash (#606060 -> #00cc99 -> #292929)
 */
export function initInteractiveHovers(scope: HTMLElement) {
  registerGsapPlugins();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => {};

  const cleanups: Array<() => void> = [];

  gsap.utils.toArray<HTMLElement>("[data-arrow-card]", scope).forEach((card) => {
    const arrow = card.querySelector<HTMLElement>("[data-arrow-icon]");
    if (!arrow) return;

    const onEnter = () => {
      gsap.killTweensOf(arrow);
      const tl = gsap.timeline();
      tl.to(arrow, { xPercent: 150, opacity: 0, duration: 0.22, ease: "power2.in" })
        .set(arrow, { xPercent: -150, opacity: 0 })
        .to(arrow, { xPercent: 0, opacity: 1, duration: 0.32, ease: "power3.out" });
    };

    card.addEventListener("mouseenter", onEnter);
    cleanups.push(() => card.removeEventListener("mouseenter", onEnter));
  });

  gsap.utils.toArray<HTMLElement>("[data-nav-flash]", scope).forEach((el) => {
    const { nodes, revert } = splitElementText(el, "chars");
    const onEnter = () => {
      gsap.killTweensOf(nodes);
      const tl = gsap.timeline();
      tl.to(nodes, { color: "#00cc99", duration: 0.2, stagger: 0.025, ease: "power1.out" }).to(
        nodes,
        { color: "#292929", duration: 0.3, stagger: 0.025, ease: "power1.out" },
        0.18
      );
    };
    const onLeave = () => {
      gsap.killTweensOf(nodes);
      gsap.to(nodes, { clearProps: "color", duration: 0.25, stagger: 0.015 });
    };
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    cleanups.push(() => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      revert();
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
