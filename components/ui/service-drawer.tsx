"use client";

/**
 * Large central filing cabinet — one drawer per service.
 * Hover peeks the drawer; click pulls it open and keeps selection.
 */

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export type ServiceDrawerItem = {
  id: string;
  title: string;
  category: string;
};

type ServiceDrawerProps = {
  items: readonly ServiceDrawerItem[];
  activeId: string;
  onSelect: (id: string) => void;
  reduceMotion?: boolean;
  className?: string;
};

const HOVER_X = 28;
const OPEN_X = 72;
const REST_X = 0;

export default function ServiceDrawer({
  items,
  activeId,
  onSelect,
  reduceMotion = false,
  className = "",
}: ServiceDrawerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const faceRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const shadowRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const idleTween = useRef<gsap.core.Tween | null>(null);
  const hoverId = useRef<string | null>(null);

  const setFace = useCallback((id: string, node: HTMLButtonElement | null) => {
    if (node) faceRefs.current.set(id, node);
    else faceRefs.current.delete(id);
  }, []);

  const setShadow = useCallback((id: string, node: HTMLSpanElement | null) => {
    if (node) shadowRefs.current.set(id, node);
    else shadowRefs.current.delete(id);
  }, []);

  const pullDrawer = useCallback(
    (id: string, amount: number, duration = 0.45) => {
      const face = faceRefs.current.get(id);
      const shadow = shadowRefs.current.get(id);
      if (!face) return;

      if (reduceMotion) {
        gsap.set(face, { x: amount });
        if (shadow) gsap.set(shadow, { opacity: amount > 0 ? 0.35 : 0, scaleX: amount > 0 ? 1 : 0.4 });
        return;
      }

      gsap.to(face, {
        x: amount,
        duration,
        ease: amount > REST_X ? "power3.out" : "power2.inOut",
        overwrite: "auto",
      });
      if (shadow) {
        gsap.to(shadow, {
          opacity: amount <= 0 ? 0 : Math.min(0.45, 0.12 + amount / 160),
          scaleX: amount <= 0 ? 0.35 : 0.55 + amount / 140,
          duration,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    },
    [reduceMotion],
  );

  const syncOpenState = useCallback(() => {
    for (const item of items) {
      const isActive = item.id === activeId;
      const isHovered = item.id === hoverId.current;
      if (isActive) pullDrawer(item.id, OPEN_X, 0.55);
      else if (isHovered) pullDrawer(item.id, HOVER_X, 0.35);
      else pullDrawer(item.id, REST_X, 0.4);
    }
  }, [activeId, items, pullDrawer]);

  useLayoutEffect(() => {
    syncOpenState();
  }, [syncOpenState]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduceMotion) {
      idleTween.current?.kill();
      idleTween.current = null;
      return;
    }

    idleTween.current?.kill();
    idleTween.current = gsap.to(root, {
      y: -5,
      rotateX: 1.1,
      rotateY: -1.2,
      duration: 3.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      idleTween.current?.kill();
      idleTween.current = null;
    };
  }, [reduceMotion]);

  function onEnter(id: string) {
    hoverId.current = id;
    if (id === activeId) {
      pullDrawer(id, OPEN_X + 10, 0.3);
      return;
    }
    pullDrawer(id, HOVER_X, 0.32);
    /* Neighbours nudge slightly for staggered rack feel */
    const index = items.findIndex((item) => item.id === id);
    const prev = items[index - 1];
    const next = items[index + 1];
    if (prev && prev.id !== activeId) pullDrawer(prev.id, 10, 0.28);
    if (next && next.id !== activeId) pullDrawer(next.id, 10, 0.28);
  }

  function onLeave(id: string) {
    if (hoverId.current === id) hoverId.current = null;
    syncOpenState();
  }

  return (
    <div
      ref={rootRef}
      className={`sd-root relative mx-auto w-full max-w-3xl ${className}`}
      style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
      aria-label="Service drawers"
    >
      <div
        className="relative overflow-visible border border-border bg-surface p-3 sm:p-5"
        style={{
          boxShadow:
            "0 24px 60px -28px color-mix(in srgb, var(--ink, #0F172A) 35%, transparent), inset 0 1px 0 color-mix(in srgb, white 70%, transparent)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-10 opacity-40"
          aria-hidden
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--ink, #0F172A) 8%, transparent), transparent)",
          }}
        />

        <ul className="relative flex list-none flex-col gap-2.5 sm:gap-3 p-0 m-0">
          {items.map((item, index) => {
            const selected = item.id === activeId;
            return (
              <li key={item.id} className="relative">
                <span
                  ref={(node) => setShadow(item.id, node)}
                  className="pointer-events-none absolute inset-y-2 left-0 w-full origin-left bg-ink/20 blur-md"
                  aria-hidden
                  style={{ opacity: 0, transform: "scaleX(0.35)" }}
                />
                <div className="relative overflow-hidden border border-border bg-bg">
                  {/* Cabinet bay / rail */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-ink/10"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-ink/[0.04]"
                    aria-hidden
                  />

                  <button
                    ref={(node) => setFace(item.id, node)}
                    type="button"
                    aria-pressed={selected}
                    aria-label={item.title}
                    onClick={() => onSelect(item.id)}
                    onMouseEnter={() => onEnter(item.id)}
                    onMouseLeave={() => onLeave(item.id)}
                    onFocus={() => onEnter(item.id)}
                    onBlur={() => onLeave(item.id)}
                    className={`sd-face relative flex min-h-[4.25rem] w-full cursor-pointer items-center gap-4 border border-border bg-white px-5 py-4 text-left transition-colors duration-200 sm:min-h-[5rem] sm:px-7 sm:py-5 ${
                      selected
                        ? "border-ink text-ink"
                        : "text-ink-soft hover:border-ink-soft hover:text-ink"
                    }`}
                    style={{
                      transform: "translate3d(0,0,0)",
                      willChange: "transform",
                      boxShadow: selected
                        ? "0 14px 28px -18px color-mix(in srgb, var(--cta, #0369A1) 55%, transparent)"
                        : "0 10px 22px -18px color-mix(in srgb, var(--ink, #0F172A) 40%, transparent)",
                    }}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center border text-xs font-semibold tracking-wide sm:h-11 sm:w-11 ${
                        selected
                          ? "border-cta bg-cta text-white"
                          : "border-border bg-bg text-ink-soft"
                      }`}
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-cta">
                        {item.category}
                      </span>
                      <span className="mt-1 block truncate text-base font-semibold tracking-tight text-ink sm:text-lg">
                        {item.title}
                      </span>
                    </span>

                    {/* Handle */}
                    <span
                      className={`relative h-2.5 w-14 shrink-0 rounded-sm border sm:w-16 ${
                        selected ? "border-ink bg-ink/80" : "border-ink-soft/50 bg-ink-soft/30"
                      }`}
                      aria-hidden
                    >
                      <span className="absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-white/35" />
                    </span>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
