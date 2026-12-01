"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceCabinet from "@/components/ui/service-cabinet";
import ServiceLaptopCard, { pitchById } from "@/components/home/ServiceLaptopCard";
import ServiceBridge, { type CablePhase } from "@/components/home/ServiceBridge";
import { CINEMATIC_STAGE_STYLES } from "@/components/ui/cinematic-stage-styles";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Five drawers (bottom → top). Digital Marketing opens once the stage
 * is on-screen so drawer + laptop hinge are both visible.
 * Pitch / 12 stock blades → 2.4× height.
 */
const DESK_SERVICES = [
  { id: "marketing", title: "Digital Marketing" },
  { id: "devdesign", title: "Development & Design" },
  { id: "seo", title: "SEO Services" },
  { id: "social", title: "Social Media Marketing" },
  { id: "content", title: "Content Creation" },
] as const;

type ServiceId = (typeof DESK_SERVICES)[number]["id"];

const DEFAULT_ID: ServiceId = "marketing";

const deskItems = DESK_SERVICES.map((service) => ({
  id: service.id,
  title: service.title,
  accent: pitchById[service.id]?.accent ?? "#A855F7",
}));

export default function ServiceExplorer() {
  /** null until viewport debut — drawers start closed */
  const [activeId, setActiveId] = useState<ServiceId | null>(null);
  const [bridgeId, setBridgeId] = useState<ServiceId | null>(null);
  const [bridgeReady, setBridgeReady] = useState(false);
  const [cablePhase, setCablePhase] = useState<CablePhase>("extending");
  const [screenPowered, setScreenPowered] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : false,
  );
  const [linkPulse, setLinkPulse] = useState(0);
  const [lidTick, setLidTick] = useState(0);
  const [lidOpen, setLidOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const closingRef = useRef(false);
  const debutDoneRef = useRef(false);
  const cableStartTimer = useRef<number | null>(null);
  const items = useMemo(() => deskItems, []);
  const displayId = (bridgeId ?? activeId ?? DEFAULT_ID) as ServiceId;
  const accent = pitchById[displayId]?.accent ?? "#A855F7";
  const drawersHeld = closing || cablePhase === "retracting" ? null : activeId;

  const playDebut = useCallback(() => {
    if (debutDoneRef.current || closingRef.current) return;
    debutDoneRef.current = true;
    /* Keep a manual pick; otherwise open Digital Marketing for the first show. */
    setActiveId((prev) => prev ?? DEFAULT_ID);
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desk = window.matchMedia("(min-width: 768px)");
    const syncMotion = () => setReduceMotion(motion.matches);
    const syncDesk = () => setIsDesktop(desk.matches);
    syncMotion();
    syncDesk();
    motion.addEventListener("change", syncMotion);
    desk.addEventListener("change", syncDesk);
    return () => {
      motion.removeEventListener("change", syncMotion);
      desk.removeEventListener("change", syncDesk);
    };
  }, []);

  /**
   * When the desk stage is on-screen and the enter fade has enough opacity,
   * open Digital Marketing once → cable/power → laptop hinge.
   */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const tryDebut = () => {
      if (debutDoneRef.current) return;
      const cabinet = stage.querySelector(".svc-cabinet-enter") as HTMLElement | null;
      const laptop = stage.querySelector(".svc-laptop-enter") as HTMLElement | null;
      const cabOp = cabinet ? Number.parseFloat(getComputedStyle(cabinet).opacity || "0") : 1;
      const lapOp = laptop ? Number.parseFloat(getComputedStyle(laptop).opacity || "0") : 1;
      if (cabOp < 0.55 || lapOp < 0.55) return;
      playDebut();
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || entry.intersectionRatio < 0.4) return;
        tryDebut();
        if (debutDoneRef.current) io.disconnect();
      },
      { threshold: [0.4, 0.55, 0.7, 0.85] },
    );
    io.observe(stage);

    /* Scrub fade may cross opacity after IO already fired — poll briefly while on stage. */
    const poll = window.setInterval(() => {
      if (debutDoneRef.current) {
        window.clearInterval(poll);
        return;
      }
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      if (visible / Math.min(rect.height, vh) < 0.4) return;
      tryDebut();
      if (debutDoneRef.current) {
        window.clearInterval(poll);
        io.disconnect();
      }
    }, 120);

    return () => {
      io.disconnect();
      window.clearInterval(poll);
    };
  }, [playDebut]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;
      const cardH = isMobile ? vh * 0.88 : vh * 0.85;
      /* Higher peek — heading sits closer to the composition. */
      const peekPx = isMobile ? 96 : 128;
      const peekY = (vh + cardH) / 2 - peekPx;

      gsap.set(".svc-main-card", { y: vh + 120, autoAlpha: 1 });
      gsap.set(".svc-phone-stage-bg", { opacity: 0 });
      gsap.set(".svc-scroll-hint", { autoAlpha: 0 });
      gsap.set([".svc-laptop-enter", ".svc-cabinet-enter", ".svc-stage-heading"], {
        autoAlpha: 0,
        y: isMobile ? 80 : 120,
        scale: 0.9,
      });

      if (reduce) {
        gsap.set(".svc-main-card", {
          y: 0,
          width: "100%",
          height: "100%",
          borderRadius: "0px",
        });
        gsap.set(".svc-phone-stage-bg", { opacity: 1 });
        gsap.set(".svc-text-wrapper", { autoAlpha: 0, clearProps: "filter" });
        gsap.set([".svc-laptop-enter", ".svc-cabinet-enter", ".svc-stage-heading"], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });
        /* Stage already visible — open drawer + hinge once. */
        requestAnimationFrame(() => playDebut());
        return;
      }

      gsap.set(".svc-text-wrapper", {
        autoAlpha: 0,
        y: 48,
        filter: "blur(16px)",
        scale: 0.92,
      });

      const introTl = gsap.timeline({ paused: true });
      introTl
        .to(".svc-text-wrapper", {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          scale: 1,
          duration: 1.2,
          ease: "expo.out",
        })
        .fromTo(
          ".svc-main-card",
          { y: vh + 120 },
          { y: peekY, duration: 1.0, ease: "power3.out", overwrite: "auto" },
          "-=0.55",
        )
        .to(".svc-scroll-hint", { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, "-=0.3");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=1800" : "+=2200",
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => introTl.progress(1).pause(),
        },
      });

      scrollTl
        .to(".svc-scroll-hint", { autoAlpha: 0, y: 12, duration: 0.25, ease: "power1.out" }, 0)
        .set(".svc-scroll-hint", { autoAlpha: 0, display: "none" }, 0.3)
        .to(
          [".svc-text-wrapper", ".svc-bg-grid", ".svc-ambient"],
          { scale: 1.06, filter: "blur(12px)", opacity: 0.16, ease: "power2.out", duration: 0.95 },
          0,
        )
        .fromTo(
          ".svc-main-card",
          {
            y: peekY,
            width: isMobile ? "92vw" : "85vw",
            height: isMobile ? "88vh" : "85vh",
            borderRadius: isMobile ? "28px" : "40px",
          },
          {
            y: 0,
            width: "100%",
            height: "100%",
            borderRadius: "0px",
            ease: "power2.inOut",
            duration: 1.05,
            overwrite: "auto",
          },
          0,
        )
        .to(".svc-phone-stage-bg", { opacity: 1, duration: 0.85, ease: "power2.out" }, 0.05)
        .to(
          ".svc-stage-heading",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: "power2.out",
            duration: 0.85,
          },
          0.12,
        )
        .to(
          ".svc-laptop-enter",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: "power2.inOut",
            duration: 1.15,
          },
          0.2,
        )
        .to(
          ".svc-cabinet-enter",
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            ease: "power2.inOut",
            duration: 1.15,
          },
          0.35,
        )
        .set(".svc-text-wrapper", { autoAlpha: 0 })
        .to({}, { duration: 0.55 })
        .to({}, { duration: 0.4 });

      ScrollTrigger.create({
        trigger: root,
        start: "top 85%",
        once: true,
        onEnter: () => introTl.play(0),
      });

      /* After cabinet/laptop scrub in, fire debut once (drawer + hinge). */
      scrollTl.call(
        () => {
          playDebut();
        },
        undefined,
        1.2,
      );

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, root);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      if (cableStartTimer.current) {
        window.clearTimeout(cableStartTimer.current);
        cableStartTimer.current = null;
      }
      ctx.revert();
    };
  }, [playDebut]);

  /** Hover — preview drawer; screen dark until new cable connects. */
  const onSelect = useCallback((id: string) => {
    if (closingRef.current) return;
    setActiveId(id as ServiceId);
    if (id !== bridgeId) {
      setScreenPowered(false);
      setBridgeReady(false);
      setCablePhase("extending");
    }
  }, [bridgeId]);

  /** Click — lid after power. Bridge from onOpenComplete. */
  const onActivate = useCallback((origin: { id: string }) => {
    if (closingRef.current) return;
    setActiveId(origin.id as ServiceId);
    if (origin.id !== bridgeId) {
      setScreenPowered(false);
      setBridgeReady(false);
      setCablePhase("extending");
    } else if (screenPowered) {
      setLidTick((n) => n + 1);
    }
  }, [bridgeId, screenPowered]);

  /** Drawer settled → open lid first, then cable (so port target is stable). */
  const onOpenComplete = useCallback(
    (id: string) => {
      if (closingRef.current) return;
      setBridgeId(id as ServiceId);
      setLidOpen(true);
      setClosing(false);
      closingRef.current = false;

      if (!isDesktop) {
        setBridgeReady(false);
        setScreenPowered(true);
        return;
      }

      setScreenPowered(false);
      setCablePhase("extending");
      if (cableStartTimer.current) window.clearTimeout(cableStartTimer.current);
      /* Wait for hinge to open enough before aiming the energy bridge. */
      cableStartTimer.current = window.setTimeout(() => {
        if (closingRef.current) return;
        setBridgeReady(true);
        setLinkPulse((n) => n + 1);
      }, reduceMotion ? 40 : 720);
    },
    [isDesktop, reduceMotion],
  );

  const onCableConnected = useCallback(() => {
    if (closingRef.current || cablePhase === "retracting") return;
    setScreenPowered(true);
  }, [cablePhase]);

  const onCableRetracted = useCallback(() => {
    if (cableStartTimer.current) {
      window.clearTimeout(cableStartTimer.current);
      cableStartTimer.current = null;
    }
    closingRef.current = false;
    setClosing(false);
    setBridgeReady(false);
    setBridgeId(null);
    setActiveId(null);
    setCablePhase("extending");
  }, []);

  /** Click-away (stage, outside cabinet) → reverse cable + close drawers. */
  const onStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(".svc-cabinet-shell")) return;
      if (target.closest(".svc-cta")) return;
      if (closingRef.current || cablePhase === "retracting") return;
      if (!screenPowered && !bridgeReady) return;

      closingRef.current = true;
      setClosing(true);
      setScreenPowered(false);

      if (isDesktop && bridgeReady && bridgeId) {
        setCablePhase("retracting");
        return;
      }

      /* Mobile / no cable — clear selection immediately. */
      closingRef.current = false;
      setClosing(false);
      setBridgeReady(false);
      setBridgeId(null);
      setActiveId(null);
    },
    [bridgeReady, cablePhase, bridgeId, screenPowered, isDesktop],
  );

  return (
    <section
      ref={rootRef}
      id="services"
      aria-label="Our services"
      className="tt-cinematic tt-services relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#050505] text-foreground antialiased"
      style={{ perspective: "1500px", backgroundColor: "#050505" }}
    >
      <style dangerouslySetInnerHTML={{ __html: CINEMATIC_STAGE_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="cine-ambient svc-ambient" aria-hidden="true" />
      <div
        className="bg-grid-theme svc-bg-grid absolute inset-0 z-0 pointer-events-none opacity-25"
        aria-hidden="true"
      />

      <div className="svc-text-wrapper absolute z-10 flex w-full max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#E2C8DC]">
          02 — What we do
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-3d-matte sm:mt-4 sm:text-5xl md:text-6xl">
          Discover what we{" "}
          <span className="text-silver-matte">can create.</span>
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-400 sm:mt-4 sm:text-base md:text-lg">
          Choose a drawer. Explore what we can build together.
        </p>
      </div>

      <div className="svc-scroll-hint cine-scroll-hint" aria-hidden="true">
        <span className="cine-scroll-hint-label">Scroll to explore</span>
        <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={2.25} />
      </div>

      <div
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
        style={{ perspective: "1500px" }}
      >
        <div className="svc-main-card premium-depth-card pointer-events-auto relative flex h-[88vh] w-[92vw] items-center justify-center overflow-hidden rounded-[28px] md:h-[85vh] md:w-[85vw] md:rounded-[40px]">
          <div className="svc-phone-stage-bg phone-stage-bg" aria-hidden="true" />

          <div
            ref={stageRef}
            className="svc-desk-stage relative z-10 mx-auto flex h-full w-full max-w-[90rem] flex-col justify-start gap-2 px-4 pb-4 pt-3 sm:gap-3 sm:pb-5 sm:pt-4 md:px-8 md:pb-6 md:pt-5"
            onPointerDown={onStagePointerDown}
          >
            <div className="svc-stage-heading pointer-events-none mx-auto max-w-2xl shrink-0 px-2 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C4A4C8] sm:text-xs">
                What we do
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl md:text-3xl">
                Discover what we can create.
              </h2>
              <p className="mt-1.5 text-xs text-white/55 sm:text-sm">
                Choose a drawer. Explore what we can build together.
              </p>
            </div>

            {/* Cable bridge — stage-local coords; md+ only. */}
            <div className="pointer-events-none absolute inset-0 z-[2] hidden md:block" aria-hidden>
              {bridgeReady && bridgeId ? (
                <ServiceBridge
                  accent={accent}
                  pulse={linkPulse}
                  activeId={bridgeId}
                  stageRef={stageRef}
                  phase={cablePhase}
                  reduceMotion={reduceMotion}
                  onConnected={onCableConnected}
                  onRetracted={onCableRetracted}
                />
              ) : null}
            </div>

            <div className="relative z-[3] grid min-h-0 flex-1 grid-cols-1 content-start items-start gap-4 md:grid-cols-[1.25fr_0.95fr] md:gap-3 md:pt-1 lg:gap-5 lg:pt-2">
              <div className="svc-laptop-enter relative z-[3] w-full min-w-0 overflow-visible -translate-y-6 md:-translate-y-10 md:pr-1 lg:-translate-y-12">
                <ServiceLaptopCard
                  serviceId={displayId}
                  lidTick={lidTick}
                  lidOpen={lidOpen}
                  powered={screenPowered}
                  reduceMotion={reduceMotion}
                />
              </div>

              <div className="svc-cabinet-enter relative z-[3] flex w-full min-w-0 -translate-y-1 justify-center md:-translate-y-3 md:justify-end md:pl-1 lg:-translate-y-4">
                <div className="svc-cabinet-shell relative w-full max-w-lg md:max-w-xl lg:max-w-2xl">
                  <ServiceCabinet
                    items={items}
                    activeId={activeId ?? undefined}
                    heldOpenId={drawersHeld}
                    reduceMotion={reduceMotion}
                    onSelect={onSelect}
                    onActivate={onActivate}
                    onOpenComplete={onOpenComplete}
                    className="relative z-[1] h-[min(52vh,580px)] w-full md:h-[min(68vh,720px)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
