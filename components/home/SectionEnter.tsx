"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type SectionEnterProps = {
  children: ReactNode;
  className?: string;
  /** Stagger children matching this selector (relative to root). */
  stagger?: string;
  /**
   * When true, animate in once and stay.
   * Default false — section comes in and leaves with the viewport (hero language).
   */
  once?: boolean;
};

/** Viewport enter/exit — same blur/scale language as Hero text + Services intro. */
export default function SectionEnter({
  children,
  className = "",
  stagger,
  once = false,
}: SectionEnterProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = root.querySelector(".section-enter");
    if (!target) return;

    const items = stagger ? root.querySelectorAll(stagger) : null;

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(target, { autoAlpha: 1, y: 0, scale: 1, clearProps: "filter" });
        if (items?.length) gsap.set(items, { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.set(target, {
        autoAlpha: 0,
        y: 56,
        filter: "blur(16px)",
        scale: 0.94,
      });
      if (items?.length) {
        gsap.set(items, { autoAlpha: 0, y: 36, scale: 0.96 });
      }

      const introTl = gsap.timeline({ paused: true });
      introTl.to(target, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 1.05,
        ease: "expo.out",
      });

      if (items?.length) {
        introTl.to(
          items,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.6",
        );
      }

      if (once) {
        ScrollTrigger.create({
          trigger: root,
          start: "top 85%",
          once: true,
          onEnter: () => introTl.play(0),
        });
        return;
      }

      /* Enter while in view; reverse out when leaving either edge (incl. load mid-page). */
      ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        end: "bottom 18%",
        onToggle: (self) => {
          if (self.isActive) introTl.play();
          else introTl.reverse();
        },
      });
    }, root);

    return () => ctx.revert();
  }, [stagger, once]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
