"use client";

/**
 * MacBook frame (PNG) with service UI in the screen inset.
 * First power runs a 3D hinge open once; lid stays open until reload.
 * Later service swaps crossfade only (no lid).
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  AppWindow,
  ArrowRight,
  BarChart3,
  Code2,
  ImageIcon,
  LayoutTemplate,
  LineChart,
  Megaphone,
  Monitor,
  MonitorSmartphone,
  Palette,
  PenLine,
  Search,
  Share2,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Video,
  Cable,
  Zap,
  type LucideIcon,
} from "lucide-react";
type Offer = { icon: LucideIcon; label: string };
type Foot = { icon: LucideIcon; label: string };

export type ServicePitch = {
  accent: string;
  headerIcon: LucideIcon;
  title: string;
  titleAccent?: string;
  /** Full name for contact / a11y. */
  fullTitle?: string;
  tagline: string;
  cta: string;
  offers: Offer[];
  footer: Foot[];
  image: string;
};

export const pitchById: Record<string, ServicePitch> = {
  content: {
    accent: "#A855F7",
    headerIcon: Video,
    title: "Content",
    titleAccent: "Creation",
    fullTitle: "Content Creation",
    tagline: "Scroll-stopping content that builds your brand.",
    cta: "Let’s Create",
    offers: [
      { icon: Video, label: "Videos & Reels" },
      { icon: PenLine, label: "Social Content" },
      { icon: ImageIcon, label: "Visual Storytelling" },
    ],
    footer: [
      { icon: Zap, label: "Creative & Strategic" },
      { icon: Target, label: "On-Brand Content" },
      { icon: BarChart3, label: "Real Engagement" },
    ],
    image: "/img/services/content.png",
  },
  social: {
    accent: "#C026D3",
    headerIcon: Megaphone,
    title: "Social Media",
    titleAccent: "Marketing",
    fullTitle: "Social Media Marketing",
    tagline: "Grow your community. Turn followers into customers.",
    cta: "Grow With Us",
    offers: [
      { icon: Users, label: "Build Community" },
      { icon: Share2, label: "Boost Engagement" },
      { icon: TrendingUp, label: "Drive Sales" },
    ],
    footer: [
      { icon: Smartphone, label: "Always Present" },
      { icon: Zap, label: "On-Brand Voice" },
      { icon: BarChart3, label: "Audience Growth" },
    ],
    image: "/img/services/social.png",
  },
  seo: {
    accent: "#A855F7",
    headerIcon: Search,
    title: "SEO",
    titleAccent: "Services",
    fullTitle: "SEO Services",
    tagline: "Get found. Stay ahead.",
    cta: "Rank Higher",
    offers: [
      { icon: Code2, label: "Technical SEO" },
      { icon: LayoutTemplate, label: "On-Page Optimisation" },
      { icon: LineChart, label: "Higher Rankings" },
    ],
    footer: [
      { icon: Search, label: "Search Visibility" },
      { icon: TrendingUp, label: "Durable Growth" },
      { icon: Target, label: "Buyer Intent" },
    ],
    image: "/img/services/seo.png",
  },
  devdesign: {
    accent: "#E879F9",
    headerIcon: Palette,
    title: "Development",
    titleAccent: "& Design",
    fullTitle: "Development & Design",
    tagline: "Beautiful products, engineered to perform.",
    cta: "Build With Us",
    offers: [
      { icon: Palette, label: "Product Design" },
      { icon: Code2, label: "Product Builds" },
      { icon: MonitorSmartphone, label: "Any Screen" },
    ],
    footer: [
      { icon: Monitor, label: "Desktop Class" },
      { icon: Smartphone, label: "Pocket Native" },
      { icon: Zap, label: "Ready to Scale" },
    ],
    image: "/img/services/design.png",
  },
  marketing: {
    accent: "#D946EF",
    headerIcon: Megaphone,
    title: "Digital",
    titleAccent: "Marketing",
    fullTitle: "Digital Marketing",
    tagline: "Campaigns that find the right audience and convert.",
    cta: "Grow With Us",
    offers: [
      { icon: Target, label: "Paid Campaigns" },
      { icon: BarChart3, label: "Performance" },
      { icon: TrendingUp, label: "Growth Loops" },
    ],
    footer: [
      { icon: Megaphone, label: "Brand Reach" },
      { icon: Users, label: "Qualified Leads" },
      { icon: LineChart, label: "Measurable ROI" },
    ],
    image: "/img/services/social.png",
  },
  /* Legacy keys kept for any external refs */
  design: {
    accent: "#E879F9",
    headerIcon: Palette,
    title: "Product",
    titleAccent: "Design",
    tagline: "Experiences that feel premium on every screen.",
    cta: "Design With Us",
    offers: [
      { icon: Palette, label: "Brand Systems" },
      { icon: Smartphone, label: "App Flows" },
      { icon: Monitor, label: "Screen Systems" },
    ],
    footer: [
      { icon: MonitorSmartphone, label: "Every Screen" },
      { icon: Target, label: "First Impression" },
      { icon: Zap, label: "Clear Paths" },
    ],
    image: "/img/services/design.png",
  },
  dev: {
    accent: "#818CF8",
    headerIcon: Code2,
    title: "Product",
    titleAccent: "Development",
    tagline: "Fast, reliable products your customers live in.",
    cta: "Build With Us",
    offers: [
      { icon: AppWindow, label: "Product Builds" },
      { icon: MonitorSmartphone, label: "Any Screen" },
      { icon: TrendingUp, label: "Ready to Scale" },
    ],
    footer: [
      { icon: Zap, label: "Always On" },
      { icon: Monitor, label: "Desktop Class" },
      { icon: Smartphone, label: "Pocket Native" },
    ],
    image: "/img/services/dev.png",
  },
};

export type ServiceLaptopCardProps = {
  serviceId: string;
  /** Kept for API compat — lid only opens once. */
  lidTick?: number;
  /** Hinge open request (before cable). Opens once, stays open until reload. */
  lidOpen?: boolean;
  /** Cable connected — screen content visible. */
  powered?: boolean;
  reduceMotion?: boolean;
};

const LID_CLOSED_X = -102;
const LID_OPEN_X = 0;
const LID_ORIGIN = "50% 94%";
/** Lift closed lid so it doesn’t sit too low in the stage. */
const LID_CLOSED_Y = -56;
const LID_OPEN_Y = 0;

export default function ServiceLaptopCard({
  serviceId,
  lidTick = 0,
  lidOpen = false,
  powered = false,
  reduceMotion = false,
}: ServiceLaptopCardProps) {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const screenRef = useRef<HTMLDivElement | null>(null);
  const lidRef = useRef<HTMLDivElement | null>(null);
  const first = useRef(true);
  const lidOpened = useRef(false);
  const lidReady = useRef(false);
  const openingTl = useRef<gsap.core.Timeline | null>(null);
  const lastLidTick = useRef(lidTick);
  const lastPowered = useRef(powered);
  const lastLidOpen = useRef(lidOpen);
  const lastServiceId = useRef(serviceId);

  const pitch = pitchById[serviceId] ?? pitchById.content!;
  const contactTitle =
    pitch.fullTitle ?? `${pitch.title}${pitch.titleAccent ? ` ${pitch.titleAccent}` : ""}`;
  const HeaderIcon = pitch.headerIcon;

  /* Mount closed (lifted). First lidOpen hinges once. Power only reveals UI. */
  useEffect(() => {
    const content = contentRef.current;
    const lid = lidRef.current;
    if (!content || !lid) return;

    const openLid = () => {
      lidOpened.current = true;
      lidReady.current = false;
      lastLidOpen.current = true;
      lastLidTick.current = lidTick;
      lastServiceId.current = serviceId;
      openingTl.current?.kill();

      if (reduceMotion) {
        gsap.set(lid, {
          rotateX: LID_OPEN_X,
          y: LID_OPEN_Y,
          transformOrigin: LID_ORIGIN,
          transformPerspective: 2200,
          force3D: true,
        });
        lidReady.current = true;
        if (powered) gsap.set(content, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.set(lid, {
        rotateX: LID_CLOSED_X,
        y: LID_CLOSED_Y,
        transformOrigin: LID_ORIGIN,
        transformPerspective: 2200,
        force3D: true,
      });
      gsap.set(content, { autoAlpha: 0, y: 10 });

      const tl = gsap.timeline({
        onComplete: () => {
          lidReady.current = true;
          openingTl.current = null;
        },
      });
      openingTl.current = tl;
      tl.to(lid, {
        rotateX: LID_OPEN_X,
        y: LID_OPEN_Y,
        duration: 1.15,
        ease: "power3.inOut",
        transformOrigin: LID_ORIGIN,
      });
    };

    if (first.current) {
      first.current = false;
      lastPowered.current = powered;
      lastLidOpen.current = lidOpen;
      gsap.set(content, { autoAlpha: 0 });
      gsap.set(lid, {
        rotateX: lidOpen && reduceMotion ? LID_OPEN_X : LID_CLOSED_X,
        y: lidOpen && reduceMotion ? LID_OPEN_Y : LID_CLOSED_Y,
        transformOrigin: LID_ORIGIN,
        transformPerspective: 2200,
        force3D: true,
      });

      if (lidOpen) openLid();
      return;
    }

    if (lidOpen && !lidOpened.current) {
      openLid();
    }

    if (powered === lastPowered.current) return;
    lastPowered.current = powered;

    if (!powered) {
      if (reduceMotion) {
        gsap.set(content, { autoAlpha: 0 });
        return;
      }
      gsap.to(content, { autoAlpha: 0, y: 4, duration: 0.22, ease: "power2.in" });
      return;
    }

    if (reduceMotion) {
      gsap.set(content, { autoAlpha: 1 });
      return;
    }

    gsap.fromTo(
      content,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
    );
  }, [lidOpen, powered, reduceMotion, lidTick, serviceId]);

  /* Soft crossfade when hover swaps the service (no lid). Skip during first hinge. */
  useEffect(() => {
    const content = contentRef.current;
    if (!content || !powered || !lidReady.current) return;

    if (lidTick !== lastLidTick.current) {
      lastLidTick.current = lidTick;
      return;
    }

    if (serviceId === lastServiceId.current) return;
    lastServiceId.current = serviceId;

    if (reduceMotion) {
      gsap.set(content, { autoAlpha: 1 });
      return;
    }

    const tl = gsap.timeline();
    tl.to(content, { autoAlpha: 0, y: 6, duration: 0.14, ease: "power2.in" });
    tl.set(content, { y: -6 });
    tl.to(content, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" });
    return () => {
      tl.kill();
    };
  }, [serviceId, reduceMotion, lidTick, powered]);

  return (
    <div
      className={`svc-mbook relative mx-auto w-full max-w-[40rem] lg:max-w-[48rem]${powered ? " svc-mbook--powered" : ""}${lidOpen ? " svc-mbook--lid-open" : " svc-mbook--lid-closed"}`}
      aria-label={`${contactTitle} laptop`}
      style={{ ["--svc-accent" as string]: pitch.accent }}
    >
      <div className="svc-mbook-scene">
        {/* One laptop only — hinged closed by default, opens once. */}
        <div ref={lidRef} className="svc-mbook-lid">
          <div className="svc-mbook-lid__face svc-mbook-lid__face--front">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src="/img/macbook/frame.png"
              className="pointer-events-none relative z-10 block h-auto w-full select-none"
              draggable={false}
            />

            <div
              ref={screenRef}
              className="svc-laptop-screen absolute left-[9.15%] right-[9.2%] z-[1] overflow-hidden bg-[#050508]"
              style={{ ["--svc-accent" as string]: pitch.accent }}
            >
              <div
                className={`svc-screen-standby pointer-events-none absolute inset-0 z-[1] flex flex-col items-center justify-center px-5 text-center sm:px-8${powered ? " svc-screen-standby--off" : ""}`}
                aria-hidden={powered}
              >
                <div className="svc-screen-standby__visual" aria-hidden>
                  <span className="svc-screen-standby__orbit" />
                  <span className="svc-screen-standby__orbit svc-screen-standby__orbit--slow" />
                  <span className="svc-screen-standby__icon">
                    <Zap className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.6} />
                  </span>
                  <span className="svc-screen-standby__link">
                    <Cable className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                </div>
                <p className="svc-screen-standby__eyebrow mt-4">Standby</p>
                <h4 className="mt-1.5 text-sm font-semibold tracking-tight text-white/90 sm:text-[15px]">
                  Waiting for a charge
                </h4>
                <p className="mt-1.5 max-w-[26ch] text-[11px] leading-relaxed text-white/45 sm:text-xs">
                  Pull a drawer — power arcs in from the right side of the laptop.
                </p>
                <div className="svc-screen-standby__dots mt-4" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div
                ref={contentRef}
                className="svc-laptop-ui relative z-[2] flex h-full min-h-0 flex-col overflow-hidden opacity-0"
              >
                <div className="svc-hero-stage pointer-events-none absolute inset-0 z-0" aria-hidden>
                  <div
                    key={pitch.image}
                    className="svc-hero-render"
                    style={{ backgroundImage: `url(${pitch.image})` }}
                  />
                  <div className="svc-hero-fade" />
                </div>

                <div className="relative z-[1] flex shrink-0 items-center gap-2 border-b border-white/[0.06] px-3 py-2 sm:px-4 sm:py-2.5">
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-md sm:h-7 sm:w-7"
                    style={{
                      color: pitch.accent,
                      background: `${pitch.accent}18`,
                      boxShadow: `0 0 16px ${pitch.accent}22`,
                    }}
                  >
                    <HeaderIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} />
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-white/45 sm:text-xs">
                    Our Services
                  </span>
                </div>

                <div className="relative z-[1] grid min-h-0 flex-1 grid-cols-[1fr_0.95fr] items-center gap-2 px-3 pb-1.5 pt-2 sm:gap-3 sm:px-4 sm:pt-2.5">
                  <div className="flex min-h-0 flex-col justify-center gap-2.5 sm:gap-3.5">
                    <div>
                      <h3 className="text-[1.4rem] font-bold leading-[1.05] tracking-tight sm:text-2xl md:text-[2.05rem]">
                        <span className="text-white">{pitch.title} </span>
                        <span
                          className="bg-clip-text text-transparent"
                          style={{
                            backgroundImage: `linear-gradient(120deg, ${pitch.accent}, #f5d0fe 70%)`,
                          }}
                        >
                          {pitch.titleAccent}
                        </span>
                      </h3>
                      <p className="mt-1.5 max-w-[28ch] text-[12px] leading-snug text-white/58 sm:mt-2 sm:text-sm md:text-[15px]">
                        {pitch.tagline}
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5 sm:gap-3.5">
                      {pitch.offers.map(({ icon: OfferIcon, label }) => (
                        <div
                          key={label}
                          className="flex w-[4.4rem] flex-col items-center gap-1.5 text-center sm:w-[5.2rem]"
                        >
                          <span
                            className="flex h-8 w-8 items-center justify-center rounded-xl border sm:h-9 sm:w-9"
                            style={{
                              borderColor: `${pitch.accent}4d`,
                              color: pitch.accent,
                              background: `linear-gradient(160deg, ${pitch.accent}22, ${pitch.accent}0a)`,
                              boxShadow: `0 6px 16px ${pitch.accent}14`,
                            }}
                          >
                            <OfferIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </span>
                          <span className="text-[9px] font-medium leading-tight text-white/72 sm:text-[11px]">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const url = `/#contact?need=${encodeURIComponent(contactTitle)}`;
                        window.history.replaceState(null, "", url);
                        window.dispatchEvent(
                          new CustomEvent("techtune:need", {
                            detail: contactTitle,
                          }),
                        );
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="svc-cta inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white sm:px-4 sm:py-2 sm:text-sm"
                      style={{
                        background: `linear-gradient(120deg, ${pitch.accent}, color-mix(in srgb, ${pitch.accent} 70%, #f0abfc))`,
                        boxShadow: `0 8px 22px ${pitch.accent}40`,
                      }}
                    >
                      {pitch.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="h-full min-h-0" aria-hidden />
                </div>

                <div className="relative z-[1] mt-auto flex shrink-0 items-center justify-between gap-1 border-t border-white/[0.08] bg-black/30 px-2.5 py-1.5 backdrop-blur-[2px] sm:px-4 sm:py-2">
                  {pitch.footer.map(({ icon: FootIcon, label }, i) => (
                    <div
                      key={label}
                      className={`flex flex-1 items-center justify-center gap-1 sm:gap-1.5 ${
                        i > 0 ? "border-l border-white/10" : ""
                      }`}
                    >
                      <FootIcon
                        className="h-3 w-3 shrink-0"
                        style={{ color: pitch.accent }}
                      />
                      <span className="truncate text-[9px] font-medium text-white/78 sm:text-xs">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="svc-screen-glass pointer-events-none absolute inset-0 z-[3]" aria-hidden />
              </div>
            </div>
          </div>

          <div className="svc-mbook-lid__face svc-mbook-lid__face--back" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt=""
              className="svc-mbook-lid__logo"
              draggable={false}
            />
          </div>
        </div>

        {/*
          Fixed MagSafe-style port on the chassis right flank (not on the
          hinged lid) so the energy bridge always seats into a stable target.
        */}
        <div
          data-charge-port
          className={`svc-charge-dock pointer-events-none absolute z-[12]${powered ? " svc-charge-dock--live" : ""}`}
          aria-hidden
        >
          <span className="svc-charge-dock__glow" />
          <span className="svc-charge-dock__zap" aria-hidden />
        </div>

        <div className="svc-mbook-ground" aria-hidden />
      </div>
    </div>
  );
}
