"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Rocket, Radio } from "lucide-react";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* Sheet black/white + mild logo magenta accents */
const INJECTED_STYLES = `
  .gsap-reveal { visibility: hidden; }

  /* Beat Brk/Bootstrap heading line-height crush inside this hero */
  .tt-hero h1, .tt-hero h2, .tt-hero h3 {
      line-height: 1.2 !important;
      margin-top: 0 !important;
      text-transform: none !important;
  }
  .tt-hero .text-track,
  .tt-hero .text-days,
  .tt-hero .cta-wrapper h2 {
      line-height: 1.22 !important;
  }
  .tt-hero .text-card-silver-matte {
      line-height: 1.05 !important;
  }
  .tt-hero .text-silver-matte,
  .tt-hero .text-card-silver-matte {
      /* drop-shadow was painting into the next line */
      filter: drop-shadow(0 4px 10px rgba(184, 90, 168, 0.14));
  }
  .tt-hero p {
      line-height: 1.6 !important;
  }

  /* Beat Bootstrap .order-* !important so desktop columns stay correct */
  .tt-hero .tt-card-brand { order: 1 !important; }
  .tt-hero .tt-card-phone { order: 2 !important; }
  .tt-hero .tt-card-copy { order: 3 !important; }
  @media (min-width: 1024px) {
    .tt-hero .tt-card-copy { order: 1 !important; }
    .tt-hero .tt-card-phone { order: 2 !important; }
    .tt-hero .tt-card-brand { order: 3 !important; }
  }

  .tt-hero .tt-card-grid {
      min-height: 0;
  }
  @media (max-width: 1023px) {
    .tt-hero .floating-badge {
      display: none !important;
    }
    /* Keep phone mockup visible — do not clip 3D / scaled bezel */
    .tt-hero .tt-card-grid {
      overflow: visible !important;
    }
    .tt-hero .mockup-scroll-wrapper,
    .tt-hero .tt-card-phone {
      overflow: visible !important;
    }
  }

  .tt-hero .hero-text-wrapper h1 {
      white-space: normal;
      max-width: 16ch;
  }
  @media (min-width: 640px) {
    .tt-hero .hero-text-wrapper h1 {
      max-width: 18ch;
    }
  }
  @media (min-width: 1024px) {
    .tt-hero .hero-text-wrapper h1 {
      max-width: 20ch;
    }
  }
  .tt-hero .cta-actions {
      margin-top: 2.5rem !important;
  }
  @media (min-width: 640px) {
    .tt-hero .cta-actions {
      margin-top: 3rem !important;
    }
  }

  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.035; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .hero-ambient {
      position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden;
  }
  .hero-ambient::before,
  .hero-ambient::after {
      content: "";
      position: absolute;
      border-radius: 50%;
      filter: blur(110px);
      opacity: 0.35;
  }
  .hero-ambient::before {
      width: 36vw; height: 36vw; max-width: 420px; max-height: 420px;
      top: -10%; left: -8%;
      background: radial-gradient(circle, rgba(184, 90, 168, 0.14) 0%, transparent 70%);
  }
  .hero-ambient::after {
      width: 40vw; height: 40vw; max-width: 460px; max-height: 460px;
      bottom: -14%; right: -10%;
      background: radial-gradient(circle, rgba(201, 160, 192, 0.1) 0%, transparent 70%);
  }

  .bg-grid-theme {
      background-size: 60px 60px;
      background-image: 
          linear-gradient(to right, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px),
          linear-gradient(to bottom, color-mix(in srgb, var(--color-foreground) 5%, transparent) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .text-3d-matte {
      color: var(--color-foreground);
      text-shadow: 
          0 10px 30px color-mix(in srgb, var(--color-foreground) 20%, transparent), 
          0 2px 4px color-mix(in srgb, var(--color-foreground) 10%, transparent);
  }

  .text-silver-matte {
      background: linear-gradient(180deg, #F5F5F5 0%, #D4B0CC 50%, #B85AA8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: drop-shadow(0px 4px 10px rgba(184, 90, 168, 0.14));
  }

  .text-card-silver-matte {
      background: linear-gradient(180deg, #F5F5F5 0%, #D8B8D0 55%, #B85AA8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: drop-shadow(0px 8px 16px rgba(0,0,0,0.55));
  }

  /* Outer card shell — darker so stage shift reads clearly */
  .premium-depth-card {
      background: linear-gradient(145deg, #141216 0%, #0a090b 100%);
      box-shadow: 
          0 40px 100px -20px rgba(0, 0, 0, 0.95),
          0 20px 40px -20px rgba(0, 0, 0, 0.85),
          0 0 0 1px rgba(184, 90, 168, 0.1),
          inset 0 1px 1px rgba(255, 255, 255, 0.1),
          inset 0 -2px 6px rgba(0, 0, 0, 0.9);
      border: 1px solid rgba(201, 160, 192, 0.12);
      position: relative;
  }

  /* Phone-stage background — distinct mid tone so black bezel pops */
  .phone-stage-bg {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
      opacity: 0;
      background:
          radial-gradient(ellipse 70% 55% at 50% 42%, rgba(184, 90, 168, 0.22) 0%, transparent 62%),
          radial-gradient(ellipse 90% 70% at 50% 100%, rgba(0, 0, 0, 0.55) 0%, transparent 55%),
          linear-gradient(165deg, #3a2f3a 0%, #2a222c 38%, #1a151c 100%);
  }

  .card-sheen {
      position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 50;
      background: radial-gradient(720px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08) 0%, rgba(184,90,168,0.06) 30%, transparent 45%);
      mix-blend-mode: screen; transition: opacity 0.3s ease;
  }

  .iphone-float-shell {
      will-change: transform;
      transform-style: preserve-3d;
  }
  .iphone-float-shell::after {
      content: "";
      position: absolute;
      left: 12%;
      right: 12%;
      bottom: -18px;
      height: 18px;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, transparent 72%);
      filter: blur(6px);
      pointer-events: none;
      z-index: 0;
      opacity: 0.7;
      animation: tt-phone-shadow 3.2s ease-in-out infinite;
  }
  @keyframes tt-phone-float {
      0%, 100% { transform: translateY(0) rotateZ(-0.6deg); }
      50% { transform: translateY(-14px) rotateZ(0.6deg); }
  }
  @keyframes tt-phone-shadow {
      0%, 100% { transform: translateY(0) scaleX(1); opacity: 0.75; }
      50% { transform: translateY(14px) scaleX(0.82); opacity: 0.4; }
  }
  @keyframes tt-badge-float-a {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
  }
  @keyframes tt-badge-float-b {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
  }
  @keyframes tt-pulse-dot {
      0%, 100% { transform: scale(1); opacity: 1; box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.45); }
      50% { transform: scale(1.15); opacity: 0.85; box-shadow: 0 0 0 6px rgba(52, 211, 153, 0); }
  }
  .iphone-bezel {
      background-color: #0a0a0a;
      box-shadow: 
          inset 0 0 0 2px #6b6b75, 
          inset 0 0 0 7px #000, 
          0 50px 90px -10px rgba(0,0,0,0.95),
          0 20px 40px -8px rgba(0,0,0,0.8),
          0 0 0 1px rgba(255,255,255,0.06),
          0 0 48px -8px rgba(184, 90, 168, 0.35);
      transform-style: preserve-3d;
  }
  .iphone-float-shell.is-floating {
      animation: tt-phone-float 3.2s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: reduce) {
      .iphone-float-shell.is-floating,
      .iphone-float-shell::after,
      .floating-badge-bob.is-live-a,
      .floating-badge-bob.is-live-b {
          animation: none !important;
      }
  }

  .hardware-btn {
      background: linear-gradient(90deg, #404040 0%, #171717 100%);
      box-shadow: 
          -2px 0 5px rgba(0,0,0,0.8),
          inset -1px 0 1px rgba(255,255,255,0.15),
          inset 1px 0 2px rgba(0,0,0,0.8);
      border-left: 1px solid rgba(255,255,255,0.05);
  }
  
  .screen-glare {
      background: linear-gradient(110deg, rgba(201, 160, 192, 0.08) 0%, rgba(255,255,255,0) 45%);
  }

  .widget-depth {
      background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(184, 90, 168, 0.04) 100%);
      box-shadow: 
          0 10px 20px rgba(0,0,0,0.3),
          inset 0 1px 1px rgba(255,255,255,0.05),
          inset 0 -1px 1px rgba(0,0,0,0.5);
      border: 1px solid rgba(201, 160, 192, 0.08);
  }

  .floating-ui-badge {
      background:
          linear-gradient(160deg, rgba(28, 22, 28, 0.92) 0%, rgba(12, 10, 14, 0.88) 100%);
      backdrop-filter: blur(28px);
      -webkit-backdrop-filter: blur(28px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow:
          0 0 0 1px rgba(184, 90, 168, 0.18),
          0 22px 44px -16px rgba(0, 0, 0, 0.85),
          0 0 40px -18px rgba(184, 90, 168, 0.35),
          inset 0 1px 0 rgba(255,255,255,0.14);
  }
  .floating-ui-badge::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
      background: linear-gradient(135deg, rgba(184,90,168,0.18) 0%, transparent 42%, transparent 100%);
      opacity: 0.9;
  }
  .floating-badge-bob.is-live-a {
      animation: tt-badge-float-a 3.6s ease-in-out infinite;
  }
  .floating-badge-bob.is-live-b {
      animation: tt-badge-float-b 4.1s ease-in-out 0.4s infinite;
  }
  .tt-live-dot {
      animation: tt-pulse-dot 1.8s ease-in-out infinite;
  }

  .btn-modern-light, .btn-modern-dark {
      transition: all 0.25s ease;
      min-height: 0;
  }
  .btn-modern-light {
      background: #f3f3f4;
      color: #171717;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.35);
  }
  .btn-modern-light:hover {
      transform: translateY(-1px);
      background: #ffffff;
      box-shadow: 0 0 0 1px rgba(184,90,168,0.22), 0 6px 14px rgba(0,0,0,0.35);
  }
  .btn-modern-light:active {
      transform: translateY(0);
      background: #e7e7e8;
  }
  .btn-modern-dark {
      background: #171717;
      color: #f5f5f5;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.1), 0 1px 2px rgba(0,0,0,0.45);
  }
  .btn-modern-dark:hover {
      transform: translateY(-1px);
      background: #222222;
      box-shadow: 0 0 0 1px rgba(184,90,168,0.28), 0 6px 14px rgba(0,0,0,0.5);
  }
  .btn-modern-dark:active {
      transform: translateY(0);
      background: #111111;
  }

  /* Kill white flash / pin-spacer bleed on mobile end of hero */
  .tt-hero,
  .tt-hero .pin-spacer,
  .tt-hero [data-pin-spacer] {
      background: #050505 !important;
  }
  .tt-hero .main-card {
      background-color: #050505;
  }

  .progress-ring {
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 402;
      stroke-dashoffset: 402;
      stroke-linecap: round;
  }

  .scroll-hint {
      position: absolute;
      left: 50%;
      bottom: clamp(4.75rem, 11vh, 6.5rem);
      z-index: 40;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.4rem;
      transform: translateX(-50%);
      pointer-events: none;
      color: rgba(226, 200, 220, 0.78);
  }
  .scroll-hint-label {
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
  }
  .scroll-hint-chevron {
      width: 1.15rem;
      height: 1.15rem;
      animation: tt-scroll-bounce 1.5s ease-in-out infinite;
  }
  @keyframes tt-scroll-bounce {
      0%, 100% { transform: translateY(0); opacity: 0.55; }
      50% { transform: translateY(6px); opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
      .scroll-hint-chevron { animation: none !important; }
  }
`;

export interface CinematicHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  brandName?: string;
  tagline1?: string;
  tagline2?: string;
  heroSubline?: string;
  cardHeading?: string;
  cardDescription?: React.ReactNode;
  metricValue?: number;
  metricLabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  primaryCtaHref?: string;
  primaryCtaLabel?: string;
  secondaryCtaHref?: string;
  secondaryCtaLabel?: string;
}

export function CinematicHero({
  brandName = "Tech Tune",
  tagline1 = "Give your big idea",
  tagline2 = "the digital edge it deserves",
  heroSubline = "Web design, mobile apps, SEO and marketing from The Tech Tune — from first layout to live campaigns.",
  cardHeading = "Build. Launch. Grow.",
  cardDescription = (
    <>
      <span className="text-white font-semibold">The Tech Tune</span> delivers web design, mobile apps,
      SEO, and content — from first layout to live campaigns that help your business grow.
    </>
  ),
  metricValue = 120,
  metricLabel = "Projects Live",
  ctaHeading = "Let’s build yours.",
  ctaDescription = "Tell us what you need — design, development, or marketing — and we will reply with a clear path.",
  primaryCtaHref = "/#contact",
  primaryCtaLabel = "Get in touch",
  secondaryCtaHref = "/#services",
  secondaryCtaLabel = "Explore services",
  className,
  ...props
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mainCardRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight * 2) return;

      cancelAnimationFrame(requestRef.current);

      requestRef.current = requestAnimationFrame(() => {
        if (mainCardRef.current && mockupRef.current) {
          const rect = mainCardRef.current.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;
          const mouseY = e.clientY - rect.top;

          mainCardRef.current.style.setProperty("--mouse-x", `${mouseX}px`);
          mainCardRef.current.style.setProperty("--mouse-y", `${mouseY}px`);

          const xVal = (e.clientX / window.innerWidth - 0.5) * 2;
          const yVal = (e.clientY / window.innerHeight - 0.5) * 2;

          gsap.to(mockupRef.current, {
            rotationY: xVal * 10,
            rotationX: -yVal * 10,
            ease: "power3.out",
            duration: 1.2,
          });
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const vh = window.innerHeight;
      const cardH = isMobile ? vh * 0.88 : vh * 0.85;
      // Thin strip only — enough for the card edge/star to read under the scroll hint
      const peekPx = isMobile ? 56 : 72;
      // Centered card: y that leaves ~peekPx visible at the bottom edge
      const peekY = (vh + cardH) / 2 - peekPx;

      // Match original prompt intro — full clear reveal, no soft fade
      gsap.set(".text-track", { autoAlpha: 0, y: 60, scale: 0.85, filter: "blur(20px)", rotationX: -20 });
      gsap.set(".text-days", { autoAlpha: 1, clipPath: "inset(0 100% 0 0)" });
      gsap.set(".hero-subline", { autoAlpha: 0, y: 24 });
      gsap.set(".main-card", { y: vh + 120, autoAlpha: 1 });
      gsap.set([".card-left-text", ".card-right-text", ".floating-badge", ".phone-widget"], {
        autoAlpha: 0,
      });
      gsap.set(".cta-wrapper", { autoAlpha: 0, scale: 0.8, filter: "blur(30px)" });
      gsap.set(".card-sheen", { autoAlpha: 1 });
      gsap.set(".phone-stage-bg", { opacity: 0 });
      gsap.set(".progress-ring", { strokeDashoffset: 402 });
      gsap.set(".scroll-hint", { autoAlpha: 0 });
      gsap.set(".mockup-scroll-wrapper", {
        y: isMobile ? 240 : 320,
        z: isMobile ? 0 : -360,
        rotationX: isMobile ? 32 : 48,
        rotateY: isMobile ? 0 : -22,
        autoAlpha: 0,
        scale: isMobile ? 0.7 : 0.6,
        transformPerspective: 1000,
      });

      const introTl = gsap.timeline({ delay: 0.3 });
      introTl
        .to(".text-track", {
          duration: 1.8,
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          rotationX: 0,
          ease: "expo.out",
        })
        .to(".text-days", { duration: 1.4, clipPath: "inset(0 0% 0 0)", ease: "power4.inOut" }, "-=1.0")
        .to(".hero-subline", { duration: 1.0, autoAlpha: 1, y: 0, ease: "power3.out" }, "-=0.6")
        // Peek the square under the copy — invite scroll
        .to(".main-card", { y: peekY, duration: 1.05, ease: "power3.out" }, "-=0.55")
        .to(".scroll-hint", { autoAlpha: 1, duration: 0.5, ease: "power2.out" }, "-=0.35");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: isMobile ? "+=2100" : "+=2400",
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTl
        // First scroll: hint gone for good — never leave a blank frame with only the hint
        .to(".scroll-hint", { autoAlpha: 0, y: 12, ease: "power1.out", duration: 0.25 }, 0)
        .set(".scroll-hint", { autoAlpha: 0, display: "none" }, 0.3)
        .to(
          [".hero-text-wrapper", ".bg-grid-theme", ".hero-ambient"],
          { scale: 1.06, filter: "blur(12px)", opacity: 0.16, ease: "power2.out", duration: 0.95 },
          0,
        )
        .to(
          ".main-card",
          {
            y: 0,
            width: "100%",
            height: "100%",
            borderRadius: "0px",
            ease: "power2.inOut",
            duration: 1.05,
          },
          0,
        )
        .to(".phone-stage-bg", { opacity: 1, duration: 0.85, ease: "power2.out" }, 0.05)
        .to(
          ".mockup-scroll-wrapper",
          {
            y: 0,
            z: 0,
            rotationX: 0,
            rotateY: 0,
            autoAlpha: 1,
            scale: 1,
            ease: "power2.inOut",
            duration: 1.55,
          },
          0.08,
        )
        .fromTo(
          ".phone-widget",
          { y: 22, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, stagger: 0.08, ease: "power2.out", duration: 0.75 },
          0.7,
        )
        .to(".progress-ring", { strokeDashoffset: 60, duration: 0.9, ease: "power2.out" }, 0.8)
        .to(".counter-val", { innerHTML: metricValue, snap: { innerHTML: 1 }, duration: 0.9, ease: "power2.out" }, 0.8)
        .fromTo(
          ".floating-badge",
          { y: 56, autoAlpha: 0, scale: 0.82 },
          { y: 0, autoAlpha: 1, scale: 1, ease: "power2.out", duration: 0.75, stagger: 0.1 },
          0.9,
        )
        .fromTo(
          ".card-left-text",
          { x: isMobile ? 0 : -36, y: isMobile ? 16 : 0, autoAlpha: 0 },
          { x: 0, y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.7 },
          0.95,
        )
        .fromTo(
          ".card-right-text",
          { x: isMobile ? 0 : 36, y: isMobile ? -10 : 0, autoAlpha: 0, scale: 0.94 },
          { x: 0, y: 0, autoAlpha: 1, scale: 1, ease: "power2.out", duration: 0.7 },
          0.95,
        )
        .to({}, { duration: 0.35 })
        .set(".hero-text-wrapper", { autoAlpha: 0 })
        // Phone clears, then card pulls back to CTA shell
        .to([".floating-badge", ".card-left-text", ".card-right-text"], {
          autoAlpha: 0,
          y: 18,
          ease: "power2.inOut",
          duration: 0.4,
          stagger: 0.02,
        })
        .to(
          ".mockup-scroll-wrapper",
          {
            y: isMobile ? 180 : 200,
            z: isMobile ? 0 : -180,
            rotationX: isMobile ? 22 : 28,
            rotateY: isMobile ? 0 : 10,
            autoAlpha: 0,
            scale: 0.8,
            ease: "power2.inOut",
            duration: 0.75,
          },
          "<",
        )
        .to(".phone-stage-bg", { opacity: 0, duration: 0.55, ease: "power2.inOut" }, "-=0.65")
        // Pull back to floating CTA shell (rounded card + depth bg)
        .to(
          ".main-card",
          {
            width: isMobile ? "92%" : "85%",
            height: isMobile ? "72%" : "78%",
            borderRadius: isMobile ? "28px" : "40px",
            ease: "power2.inOut",
            duration: 0.7,
          },
          "pullback",
        )
        .to(
          ".cta-wrapper",
          { autoAlpha: 1, scale: 1, filter: "blur(0px)", ease: "power2.inOut", duration: 0.7 },
          "pullback",
        )
        // Hold CTA, then expand full-bleed so unpin → About has no black gutter
        .to({}, { duration: 0.45 })
        .to(
          ".main-card",
          {
            width: "100%",
            height: "100%",
            borderRadius: "0px",
            ease: "power2.inOut",
            duration: 0.55,
          },
        );

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, containerRef);

    const onOrient = () => ScrollTrigger.refresh();
    window.addEventListener("orientationchange", onOrient);

    return () => {
      window.removeEventListener("orientationchange", onOrient);
      ctx.revert();
    };
  }, [metricValue]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#050505] text-foreground font-sans antialiased",
        className,
      )}
      style={{ perspective: "1500px", backgroundColor: "#050505" }}
      {...props}
    >
      <style dangerouslySetInnerHTML={{ __html: INJECTED_STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="hero-ambient" aria-hidden="true" />
      <div className="bg-grid-theme absolute inset-0 z-0 pointer-events-none opacity-25" aria-hidden="true" />

      <div
        className="hero-text-wrapper absolute z-10 flex flex-col items-center justify-center text-center w-full max-w-4xl px-5 sm:px-8 will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <h1 className="text-track gsap-reveal text-3d-matte text-[2rem] sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-tight mb-1 sm:mb-2 leading-[1.15]">
          {tagline1}
        </h1>
        <h1 className="text-days gsap-reveal text-silver-matte text-[2rem] sm:text-5xl md:text-6xl lg:text-[5rem] font-extrabold tracking-tight leading-[1.15]">
          {tagline2}
        </h1>
        {heroSubline ? (
          <p className="hero-subline gsap-reveal mt-5 sm:mt-7 max-w-xl text-sm sm:text-base md:text-lg font-normal leading-relaxed text-neutral-400">
            {heroSubline}
          </p>
        ) : null}
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span className="scroll-hint-label">Scroll to explore</span>
        <ChevronDown className="scroll-hint-chevron" strokeWidth={2.25} />
      </div>

      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none" style={{ perspective: "1500px" }}>
        <div
          ref={mainCardRef}
          className="main-card premium-depth-card relative overflow-hidden gsap-reveal flex items-center justify-center pointer-events-auto w-[92vw] md:w-[85vw] h-[88vh] md:h-[85vh] rounded-[28px] md:rounded-[40px]"
        >
          <div className="phone-stage-bg" aria-hidden="true" />
          <div className="card-sheen" aria-hidden="true" />

          <div className="tt-card-grid relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center gap-3 overflow-visible px-4 py-8 sm:gap-5 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(280px,320px)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:px-12 lg:py-12">
            {/* Brand — top on mobile, right on desktop */}
            <div className="card-right-text tt-card-brand gsap-reveal flex w-full shrink-0 justify-center px-2 lg:justify-end">
              <h2 className="max-w-[12ch] text-center text-[1.75rem] font-black uppercase leading-[1.05] tracking-tight text-card-silver-matte sm:text-4xl md:text-5xl lg:max-w-[8ch] lg:text-right lg:text-[3.75rem] xl:text-[4.75rem]">
                {brandName}
              </h2>
            </div>

            {/* Phone — sized to fit mobile without CSS scale fighting GSAP */}
            <div
              className="mockup-scroll-wrapper tt-card-phone relative flex h-[340px] w-full max-w-[280px] shrink-0 items-center justify-center overflow-visible sm:h-[400px] sm:max-w-[300px] md:h-[460px] lg:h-[540px] lg:w-full lg:max-w-none"
              style={{ perspective: "1000px" }}
            >
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="iphone-float-shell is-floating relative z-10">
                  <div
                    ref={mockupRef}
                    className="iphone-bezel relative z-10 flex h-[320px] w-[156px] flex-col rounded-[1.75rem] will-change-transform sm:h-[380px] sm:w-[184px] sm:rounded-[2.25rem] md:h-[460px] md:w-[222px] lg:h-[560px] lg:w-[270px] lg:rounded-[3rem]"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="hardware-btn absolute top-[120px] -left-[3px] z-0 h-[25px] w-[3px] rounded-l-md" aria-hidden="true" />
                    <div className="hardware-btn absolute top-[160px] -left-[3px] z-0 h-[45px] w-[3px] rounded-l-md" aria-hidden="true" />
                    <div className="hardware-btn absolute top-[220px] -left-[3px] z-0 h-[45px] w-[3px] rounded-l-md" aria-hidden="true" />
                    <div className="hardware-btn absolute top-[170px] -right-[3px] z-0 h-[70px] w-[3px] scale-x-[-1] rounded-r-md" aria-hidden="true" />

                    <div className="absolute inset-[5px] z-10 overflow-hidden rounded-[1.4rem] bg-[#08080f] text-white shadow-[inset_0_0_15px_rgba(0,0,0,1)] sm:inset-[6px] sm:rounded-[1.85rem] lg:inset-[7px] lg:rounded-[2.5rem]">
                      <div className="screen-glare pointer-events-none absolute inset-0 z-40" aria-hidden="true" />

                      <div className="absolute top-[4px] left-1/2 z-50 flex h-[18px] w-[64px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 shadow-[inset_0_-1px_2px_rgba(255,255,255,0.1)] sm:top-[5px] sm:h-[22px] sm:w-[80px] lg:h-[28px] lg:w-[100px] lg:px-3">
                        <div className="h-1 w-1 animate-pulse rounded-full bg-[#B85AA8] shadow-[0_0_6px_rgba(184,90,168,0.45)] sm:h-1.5 sm:w-1.5" />
                      </div>

                      <div className="relative flex h-full w-full flex-col px-3 pt-8 pb-5 sm:px-4 sm:pt-10 sm:pb-6 lg:px-5 lg:pt-12 lg:pb-8">
                        <div className="phone-widget mb-4 flex items-center justify-between sm:mb-6 lg:mb-8">
                          <div className="flex flex-col">
                            <span className="mb-0.5 text-[8px] font-bold uppercase tracking-widest text-neutral-400 sm:mb-1 sm:text-[10px]">Studio</span>
                            <span className="text-sm font-bold tracking-tight text-white drop-shadow-md sm:text-lg lg:text-xl">Dashboard</span>
                          </div>
                          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#B85AA8]/15 text-[10px] font-bold text-neutral-100 shadow-lg shadow-black/50 sm:h-8 sm:w-8 sm:text-xs lg:h-9 lg:w-9 lg:text-sm">
                            TT
                          </div>
                        </div>

                        <div className="phone-widget relative mx-auto mb-4 flex h-28 w-28 items-center justify-center drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] sm:mb-6 sm:h-36 sm:w-36 lg:mb-8 lg:h-44 lg:w-44">
                          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 176 176" aria-hidden="true">
                            <defs>
                              <linearGradient id="tt-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#B85AA8" />
                                <stop offset="100%" stopColor="#C9A0C0" />
                              </linearGradient>
                            </defs>
                            <circle cx="88" cy="88" r="64" fill="none" stroke="rgba(184,90,168,0.18)" strokeWidth="12" />
                            <circle
                              className="progress-ring"
                              cx="88"
                              cy="88"
                              r="64"
                              fill="none"
                              stroke="url(#tt-ring)"
                              strokeWidth="12"
                            />
                          </svg>
                          <div className="z-10 flex flex-col items-center text-center">
                            <span className="counter-val text-2xl font-extrabold tracking-tighter text-white sm:text-3xl lg:text-4xl">0</span>
                            <span className="mt-0.5 text-[7px] font-bold uppercase tracking-[0.1em] text-neutral-400 sm:text-[8px]">
                              {metricLabel}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 sm:space-y-3">
                          <div className="phone-widget widget-depth flex items-center rounded-xl p-2 sm:rounded-2xl sm:p-3">
                            <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-[#B85AA8]/25 to-neutral-900/20 shadow-inner sm:mr-3 sm:h-10 sm:w-10 sm:rounded-xl">
                              <svg className="h-3.5 w-3.5 text-[#D4B0CC] drop-shadow-md sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="mb-1.5 h-1.5 w-14 rounded-full bg-neutral-300/80 shadow-inner sm:mb-2 sm:h-2 sm:w-20" />
                              <div className="h-1 w-9 rounded-full bg-[#B85AA8]/35 shadow-inner sm:h-1.5 sm:w-12" />
                            </div>
                          </div>
                          <div className="phone-widget widget-depth flex items-center rounded-xl p-2 sm:rounded-2xl sm:p-3">
                            <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-gradient-to-br from-[#C9A0C0]/20 to-neutral-900/20 shadow-inner sm:mr-3 sm:h-10 sm:w-10 sm:rounded-xl">
                              <svg className="h-3.5 w-3.5 text-[#D4B0CC] drop-shadow-md sm:h-4 sm:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="mb-1.5 h-1.5 w-12 rounded-full bg-neutral-300/80 shadow-inner sm:mb-2 sm:h-2 sm:w-16" />
                              <div className="h-1 w-16 rounded-full bg-[#B85AA8]/35 shadow-inner sm:h-1.5 sm:w-24" />
                            </div>
                          </div>
                        </div>

                        <div className="absolute bottom-2 left-1/2 h-[4px] w-[120px] -translate-x-1/2 rounded-full bg-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status chips — left of phone / right of phone (position via left|right so GSAP transform is safe) */}
                <div className="floating-badge absolute top-10 right-[calc(50%+78px)] z-30 hidden w-[210px] lg:block xl:right-[calc(50%+96px)]">
                  <div className="floating-badge-bob is-live-a floating-ui-badge relative flex flex-col gap-2.5 rounded-2xl px-3.5 py-3">
                    <div className="relative z-[1] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="tt-live-dot inline-block h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300/90">Live</span>
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#E2C8DC]">
                        +38%
                      </span>
                    </div>
                    <div className="relative z-[1] flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B85AA8]/35 bg-gradient-to-br from-[#B85AA8]/35 to-[#1a1218] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                        <Rocket className="h-5 w-5 text-[#E2C8DC]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="text-sm font-semibold tracking-tight text-white">Ready to launch</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-neutral-400">Web · App · SEO shipped</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="floating-badge absolute bottom-16 left-[calc(50%+78px)] z-30 hidden w-[210px] lg:block xl:left-[calc(50%+96px)]">
                  <div className="floating-badge-bob is-live-b floating-ui-badge relative flex flex-col gap-2.5 rounded-2xl px-3.5 py-3">
                    <div className="relative z-[1] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[#B85AA8]" aria-hidden="true" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D4B0CC]">Sync</span>
                      </div>
                      <span className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-300">
                        Now
                      </span>
                    </div>
                    <div className="relative z-[1] flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A0C0]/30 bg-gradient-to-br from-[#C9A0C0]/25 to-[#1a1218] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                        <Radio className="h-5 w-5 text-[#E2C8DC]" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="text-sm font-semibold tracking-tight text-white">Client in the loop</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-neutral-400">Updates shared live</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy — bottom on mobile, left on desktop */}
            <div className="card-left-text tt-card-copy gsap-reveal flex w-full max-w-md shrink-0 flex-col justify-center px-2 text-center sm:px-4 lg:max-w-none lg:px-0 lg:text-left">
              <h3 className="text-lg font-bold tracking-tight text-white sm:text-2xl md:text-3xl lg:mb-4 lg:text-[1.85rem] xl:text-[2.25rem]">
                {cardHeading}
              </h3>
              <p className="mx-auto mt-2 hidden max-w-sm text-sm leading-relaxed text-[#E2C8DC]/70 md:mt-0 md:block md:text-base lg:mx-0 lg:max-w-[28ch] lg:text-base xl:max-w-[34ch] xl:text-lg">
                {cardDescription}
              </p>
            </div>
          </div>

          {/* CTA lives inside the card so bg + copy scroll as one unit */}
          <div className="cta-wrapper absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 sm:px-10 gsap-reveal pointer-events-auto will-change-transform">
            <div className="w-full max-w-xl">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-silver-matte leading-[1.2]">
                {ctaHeading}
              </h2>
              <p className="cta-desc mt-5 sm:mt-6 max-w-md mx-auto text-sm sm:text-base font-normal leading-relaxed text-neutral-400">
                {ctaDescription}
              </p>
              <div className="cta-actions flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:mx-auto sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href={primaryCtaHref}
                  aria-label={primaryCtaLabel}
                  className="btn-modern-light inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-[#050505]"
                >
                  {primaryCtaLabel}
                </Link>
                <Link
                  href={secondaryCtaHref}
                  aria-label={secondaryCtaLabel}
                  className="btn-modern-dark inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-[#050505]"
                >
                  {secondaryCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
