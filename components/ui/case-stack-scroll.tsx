"use client";

/**
 * Case Stack Scroll: cards filed up and back like folders in a drawer.
 * Wheel, drag, swipe or arrow keys roll the stack; hovering lifts a card.
 * Painted in z-order under one shared perspective so planes never clip.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import gsap from "gsap";
import {
  Code2,
  Layout,
  LineChart,
  PenLine,
  Search,
  Smartphone,
} from "lucide-react";

export type CaseFaceKind =
  | "design"
  | "dev"
  | "seo"
  | "social"
  | "content"
  | "custom"
  | "terminal"
  | "barn"
  | "gallery"
  | "gripper"
  | "poster"
  | "clinic"
  | "mesh"
  | "foundry"
  | "audio"
  | "serif"
  | "candy"
  | "sponsor";

export type CaseCard = {
  title: string;
  category: string;
  image?: string;
  face?: CaseFaceKind;
  href?: string;
  body?: string;
  points?: string[];
};

export type CaseStackScrollProps = {
  cards?: CaseCard[];
  tagline?: [string, string];
  ctaLabel?: string;
  ctaHref?: string;
  countLabel?: string;
  cursorLabel?: string;
  onSelect?: (card: CaseCard, index: number) => void;
  /** Controlled front card index (syncs with external toggles). */
  activeIndex?: number;
  onFrontChange?: (index: number) => void;
  height?: string;
  fontHref?: string | null;
  className?: string;
};

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap";

const CARDS: CaseCard[] = [
  {
    title: "Web designing",
    category: "Design",
    face: "design",
    body: "Layouts that convert visitors into leads.",
    points: ["Conversion layouts", "Brand-consistent UI", "Mobile-ready systems"],
  },
  {
    title: "Web development",
    category: "Build",
    face: "dev",
    body: "Responsive, lag-free sites with solid front and back ends.",
    points: ["Fast builds", "Clean stack", "Easy to maintain"],
  },
  {
    title: "SEO services",
    category: "Growth",
    face: "seo",
    body: "Organic visibility that lasts beyond paid spend.",
    points: ["Technical SEO", "On-page structure", "Durable content"],
  },
  {
    title: "Social media",
    category: "Channels",
    face: "social",
    body: "Channel strategies that clarify your offer.",
    points: ["Channel planning", "Content calendars", "Audience growth"],
  },
  {
    title: "Content creation",
    category: "Story",
    face: "content",
    body: "Copy and narratives written to your brand.",
    points: ["Website copy", "Articles", "SEO storytelling"],
  },
  {
    title: "Mobile & custom",
    category: "Product",
    face: "custom",
    body: "Apps and products shaped around your outcome.",
    points: ["Custom builds", "Mobile UX", "Scoped delivery"],
  },
];

const FACE_W = 1280;
const FACE_H = 800;
const FALL = 1.6;

export const slotOf = (k: number, roll: number, n: number) =>
  ((((k - roll + FALL) % n) + n) % n) - FALL;

export function cardPose(k: number, roll: number, hover: number, lift: number, n: number) {
  const s = slotOf(k, roll, n);
  let y: number;
  let z: number;
  let rot: number;
  if (s >= 0) {
    y = -s * 0.15 - s * s * 0.003;
    z = -s * 0.15;
    rot = Math.min(s, 1) * 13;
  } else {
    y = -s * 0.75;
    z = -s * 0.04;
    rot = 0;
  }
  if (hover >= 0 && lift > 0) {
    if (k === hover) {
      rot *= 1 - lift;
      y -= lift * 0.1;
      z += lift * 0.08;
    } else if (s < slotOf(hover, roll, n)) y += lift * 0.62;
    else y -= lift * 0.05;
  }
  const back = Math.min(13, n - FALL);
  const opacity =
    s < -1
      ? Math.max(0, (s + FALL) / 0.6)
      : s > back - 1.5
        ? Math.max(0, (back - s) / 1.5)
        : 1;
  return { y, z, rot, opacity, slot: s };
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Nav({
  logo,
  links,
  cta,
  dark,
}: {
  logo: ReactNode;
  links: string[];
  cta?: string;
  dark?: boolean;
}) {
  return (
    <div className={"cs-nav" + (dark ? " cs-nav-dark" : "")}>
      <span className="cs-nav-logo">{logo}</span>
      <span className="cs-nav-links">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      {cta && <span className="cs-nav-cta">{cta}</span>}
    </div>
  );
}

function Face({ kind, card }: { kind: CaseFaceKind; card?: CaseCard }) {
  const title = card?.title ?? "Service";
  const body = card?.body ?? "";
  const points = card?.points ?? [];

  switch (kind) {
    case "design":
      return (
        <div className="cs-face cs-f-design">
          <Nav logo="Tech Tune" links={["Work", "Process", "Contact"]} cta="Start project" />
          <div className="cs-f-service-hero">
            <Layout className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <ul>
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="cs-f-wire">
            <i />
            <i />
            <i />
          </div>
        </div>
      );
    case "dev":
      return (
        <div className="cs-face cs-f-dev">
          <Nav logo={<span className="cs-mono-logo">tt/</span>} links={["Stack", "Docs", "Support"]} cta="Ship build" dark />
          <div className="cs-f-service-hero cs-f-service-hero-dark">
            <Code2 className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <pre className="cs-f-code">{`const site = await build({\n  responsive: true,\n  maintainable: true,\n})`}</pre>
          </div>
        </div>
      );
    case "seo":
      return (
        <div className="cs-face cs-f-seo">
          <Nav logo="Tech Tune SEO" links={["Audit", "Keywords", "Reports"]} cta="Get audit" />
          <div className="cs-f-service-hero">
            <Search className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <div className="cs-f-rank">
              <span>Organic</span>
              <strong>+128%</strong>
              <span>visibility · 90 days</span>
            </div>
          </div>
        </div>
      );
    case "social":
      return (
        <div className="cs-face cs-f-social">
          <Nav logo="channels" links={["Plan", "Create", "Publish"]} cta="Book call" dark />
          <div className="cs-f-service-hero cs-f-service-hero-dark">
            <LineChart className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <ul>
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "content":
      return (
        <div className="cs-face cs-f-content">
          <Nav logo="story desk" links={["Copy", "Blog", "Product"]} cta="Brief us" />
          <div className="cs-f-service-hero">
            <PenLine className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <blockquote>Words that sell the offer — and still rank.</blockquote>
          </div>
        </div>
      );
    case "custom":
      return (
        <div className="cs-face cs-f-custom">
          <Nav logo="product lab" links={["Apps", "Systems", "Scope"]} cta="Scope build" dark />
          <div className="cs-f-service-hero cs-f-service-hero-dark">
            <Smartphone className="cs-f-icon" strokeWidth={1.5} />
            <b>{title}</b>
            <p>{body}</p>
            <ul>
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      );
    default:
      return (
        <div className="cs-face cs-f-design">
          <Nav logo="Tech Tune" links={["Services", "Work", "Contact"]} cta="Talk to us" />
          <div className="cs-f-service-hero">
            <b>{title}</b>
            <p>{body || card?.category}</p>
          </div>
        </div>
      );
  }
}

export default function CaseStackScroll({
  cards = CARDS,
  tagline = ["Filed by craft.", "United by outcomes."],
  ctaLabel = "Ask about this",
  ctaHref = "#contact",
  countLabel = "services",
  cursorLabel = "Select",
  onSelect,
  activeIndex,
  onFrontChange,
  height = "min(72vh, 640px)",
  fontHref = FONT_HREF,
  className = "",
}: CaseStackScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const state = useRef({
    roll: 0,
    target: 0,
    hover: -1,
    lifts: [] as number[],
    ch: 300,
    cw: 480,
    front: 0,
  });
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(-1);
  const n = cards.length;
  const onFrontChangeRef = useRef(onFrontChange);
  onFrontChangeRef.current = onFrontChange;

  useEffect(() => {
    if (activeIndex == null || n === 0) return;
    const next = ((activeIndex % n) + n) % n;
    const st = state.current;
    const current = (((Math.round(st.target) % n) + n) % n);
    if (current === next) return;
    let delta = next - current;
    if (delta > n / 2) delta -= n;
    if (delta < -n / 2) delta += n;
    st.target = Math.round(st.target) + delta;
  }, [activeIndex, n]);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const st = state.current;
    st.lifts = cards.map((_, i) => st.lifts[i] ?? 0);

    const size = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      const narrow = w < 720;
      st.cw = Math.min(narrow ? w * 0.84 : w * 0.5, (h * 0.62 * FACE_W) / FACE_H);
      st.ch = (st.cw * FACE_H) / FACE_W;
      root.style.setProperty("--cs-cw", st.cw + "px");
      root.style.setProperty("--cs-ch", st.ch + "px");
      root.style.setProperty("--cs-k", String(st.cw / FACE_W));
    };

    const place = () => {
      for (let k = 0; k < n; k++) {
        const el = cardRefs.current[k];
        if (!el) continue;
        const p = cardPose(k, st.roll, st.hover, st.hover >= 0 ? st.lifts[st.hover] : 0, n);
        el.style.transform =
          "translate3d(-50%," +
          (p.y * st.ch).toFixed(2) +
          "px," +
          (p.z * st.ch).toFixed(2) +
          "px) rotateX(" +
          (-p.rot).toFixed(2) +
          "deg)";
        el.style.opacity = p.opacity.toFixed(3);
        el.style.zIndex = String(Math.round(1000 - p.slot * 10));
        el.style.visibility = p.opacity <= 0 ? "hidden" : "visible";
        el.style.setProperty(
          "--cs-shade",
          Math.min(0.22, Math.max(0, (p.slot - 3) * 0.025)).toFixed(3),
        );
      }
    };

    const tick = () => {
      const ease = reduced() ? 1 : 0.085;
      st.roll += (st.target - st.roll) * ease;
      if (Math.abs(st.target - st.roll) < 0.0005) st.roll = st.target;
      for (let k = 0; k < n; k++) {
        const goal = k === st.hover ? 1 : 0;
        st.lifts[k] += (goal - st.lifts[k]) * (reduced() ? 1 : 0.12);
      }
      const f = (((Math.round(st.roll) % n) + n) % n);
      if (f !== st.front) {
        st.front = f;
        setFront(f);
        onFrontChangeRef.current?.(f);
      }
      place();
    };

    size();
    place();
    const ro = new ResizeObserver(() => {
      size();
      place();
    });
    ro.observe(root);
    gsap.ticker.add(tick);
    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [n, cards]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const st = state.current;
    let snap = 0;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      e.preventDefault();
      const px = e.deltaMode === 1 ? d * 32 : d;
      st.target += px / 420;
      clearTimeout(snap);
      snap = window.setTimeout(() => (st.target = Math.round(st.target)), 160);
    };
    let drag: { id: number; y: number; t: number; moved: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag = { id: e.pointerId, y: e.clientY, t: st.target, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const d = drag.y - e.clientY;
      if (!drag.moved && Math.abs(d) > 6) {
        drag.moved = true;
        root.setPointerCapture(e.pointerId);
      }
      if (drag.moved) st.target = drag.t + d / (st.ch * 0.42);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.moved) {
        st.target = Math.round(st.target);
        root.addEventListener("click", (c) => c.stopPropagation(), { capture: true, once: true });
      }
      drag = null;
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      clearTimeout(snap);
    };
  }, [n]);

  useEffect(() => {
    const root = rootRef.current;
    const cur = cursorRef.current;
    if (!root || !cur) return;
    const x = gsap.quickTo(cur, "x", { duration: reduced() ? 0 : 0.35, ease: "power3.out" });
    const y = gsap.quickTo(cur, "y", { duration: reduced() ? 0 : 0.35, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  const setLift = (k: number) => {
    state.current.hover = k;
    setHover(k);
  };

  const go = (d: number) => {
    const st = state.current;
    st.target = Math.round(st.target) + d;
  };

  const shown = hover >= 0 ? hover : front;
  const card = cards[shown];

  return (
    <div
      ref={rootRef}
      className={"cs-root" + (hover >= 0 ? " cs-lifting" : "") + (className ? " " + className : "")}
      style={{ "--cs-h": height } as CSSProperties}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <style>{CSS}</style>
      {fontHref && <link rel="stylesheet" href={fontHref} />}

      <div className="cs-stage">
        {cards.map((c, k) => (
          <button
            key={c.title + k}
            ref={(el) => {
              cardRefs.current[k] = el;
            }}
            type="button"
            className={"cs-card" + (k === hover ? " cs-on" : "")}
            aria-label={c.title + ", " + c.category}
            tabIndex={k === front ? 0 : -1}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLift(k)}
            onPointerLeave={(e) => e.pointerType === "mouse" && state.current.hover === k && setLift(-1)}
            onFocus={() => setLift(k)}
            onBlur={() => setLift(-1)}
            onClick={() => {
              if (hover !== k) return setLift(k);
              onSelect?.(c, k);
              if (c.href) window.location.href = c.href;
            }}
          >
            <span className="cs-card-in">
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt="" draggable={false} />
              ) : (
                <Face kind={c.face ?? "design"} card={c} />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="cs-label cs-left" aria-live="polite">
        <span className="cs-mono">{hover >= 0 ? card?.category : shown + 1 + " / " + n}</span>
        <span className="cs-big">{hover >= 0 ? card?.title : card?.category}</span>
      </div>
      <div className="cs-label cs-right">
        <span className="cs-big">
          {n} {countLabel}
        </span>
      </div>
      <div className="cs-mono cs-tag">
        {tagline[0]}
        <br />
        {tagline[1]}
      </div>
      <a
        className="cs-mono cs-cta"
        href={ctaHref}
        onClick={(e) => {
          if (!onSelect || !card) return;
          e.preventDefault();
          onSelect(card, shown);
        }}
      >
        <span aria-hidden="true">↳</span> {ctaLabel}
      </a>

      <div ref={cursorRef} className="cs-cursor" aria-hidden="true">
        <span>
          {cursorLabel}
          <svg viewBox="0 0 12 12" width="12" height="12">
            <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  );
}

const CSS = `
.cs-root{position:relative;height:var(--cs-h);min-height:420px;width:100%;overflow:hidden;background:transparent;color:var(--ink,#0f172a);font-family:"IBM Plex Sans",ui-sans-serif,system-ui,sans-serif;container:cs/inline-size;user-select:none;-webkit-user-select:none;outline:none}
.cs-root img{max-width:none}
.cs-stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 0%;touch-action:pan-x}
.cs-card{position:absolute;left:50%;top:88%;width:var(--cs-cw);height:var(--cs-ch);margin-top:calc(var(--cs-ch) / -2);padding:0;border:0;background:#0f172a;cursor:pointer;transform-origin:50% 50%;backface-visibility:hidden;will-change:transform;outline:none;box-shadow:0 -1px 0 rgb(15 23 42 / .08),0 18px 40px -22px rgb(15 23 42 / .4);border-radius:2px}
.cs-card::after{content:"";position:absolute;inset:0;background:#0f172a;opacity:var(--cs-shade,0);pointer-events:none;transition:opacity .2s}
.cs-card:focus-visible{outline:2px solid var(--cta,#0369a1);outline-offset:4px}
.cs-card-in{position:absolute;inset:0;overflow:hidden;display:block}
.cs-card-in img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.cs-root.cs-lifting .cs-card.cs-on{cursor:none}
.cs-label{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.35rem;pointer-events:none;z-index:20}
.cs-left{left:clamp(12px,2cqw,28px)}
.cs-right{right:clamp(12px,2cqw,28px);text-align:right}
.cs-big{font-size:clamp(14px,1.2cqw,20px);font-weight:600;letter-spacing:-.01em;line-height:1.1;color:var(--ink,#0f172a)}
.cs-mono{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:clamp(9px,.68cqw,11px);letter-spacing:.04em;text-transform:uppercase;line-height:1.45;color:var(--ink-soft,#334155)}
.cs-tag{position:absolute;left:clamp(12px,2cqw,28px);bottom:clamp(12px,2.2cqw,28px);z-index:20;pointer-events:none}
.cs-cta{position:absolute;right:clamp(12px,2cqw,28px);bottom:clamp(12px,2.2cqw,28px);z-index:20;color:inherit;text-decoration:none;padding:.5em .85em;background:color-mix(in srgb,var(--ink,#0f172a) 8%,transparent);border-radius:2px;transition:background-color .2s;color:var(--ink,#0f172a)}
.cs-cta:hover{background:color-mix(in srgb,var(--cta,#0369a1) 16%,transparent);color:var(--cta-hover,#075985)}
.cs-cursor{position:absolute;left:0;top:0;z-index:30;pointer-events:none;width:0;height:0}
.cs-cursor span{position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:50%;background:var(--cta,#0369a1);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;text-align:center;line-height:1.2;padding:0 14px;transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1);box-shadow:0 10px 30px -10px rgb(3 105 161 / .55)}
.cs-root.cs-lifting .cs-cursor span{transform:scale(1)}
@media (hover: none){.cs-cursor{display:none}}

.cs-face{position:absolute;left:0;top:0;width:1280px;height:800px;transform:scale(var(--cs-k,.4));transform-origin:0 0;overflow:hidden;text-align:left;font-family:"IBM Plex Sans",ui-sans-serif,system-ui,sans-serif;color:#0f172a;background:#fff}
.cs-face b{font-weight:600}
.cs-nav{position:absolute;left:0;right:0;top:0;height:64px;display:flex;align-items:center;gap:40px;padding:0 40px;font-size:17px;border-bottom:1px solid rgb(15 23 42 / .08);background:inherit;z-index:2}
.cs-nav-dark{color:#f8fafc;border-color:rgb(255 255 255 / .12)}
.cs-nav-logo{font-weight:700;font-size:22px;letter-spacing:-.02em;display:flex;align-items:center}
.cs-nav-links{display:flex;gap:30px;margin:0 auto;opacity:.7}
.cs-nav-cta{padding:10px 18px;border-radius:2px;background:var(--cta,#0369a1);color:#fff;font-size:15px;font-weight:500}
.cs-nav-dark .cs-nav-cta{background:#fff;color:#0f172a}
.cs-mono-logo{font-family:"IBM Plex Mono",monospace;letter-spacing:.04em}

.cs-f-service-hero{position:absolute;left:48px;right:48px;top:110px;bottom:48px;display:flex;flex-direction:column;gap:20px}
.cs-f-service-hero-dark{color:#f8fafc}
.cs-f-icon{width:48px;height:48px;color:var(--cta,#0369a1)}
.cs-f-service-hero-dark .cs-f-icon{color:#7dd3fc}
.cs-f-service-hero b{display:block;font-size:72px;line-height:.98;letter-spacing:-.035em;max-width:900px}
.cs-f-service-hero p{margin:0;font-size:26px;line-height:1.35;max-width:640px;color:#475569}
.cs-f-service-hero-dark p{color:#cbd5e1}
.cs-f-service-hero ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px;max-width:520px}
.cs-f-service-hero li{font-size:18px;padding:12px 16px;border:1px solid rgb(15 23 42 / .12);background:rgb(248 250 252 / .7)}
.cs-f-service-hero-dark li{border-color:rgb(255 255 255 / .14);background:rgb(255 255 255 / .06)}

.cs-f-design{background:linear-gradient(160deg,#f8fafc 0%,#e2e8f0 100%)}
.cs-f-design .cs-nav{background:transparent}
.cs-f-wire{position:absolute;right:56px;bottom:64px;width:360px;height:220px;display:grid;grid-template-columns:1.2fr .8fr;grid-template-rows:1fr 1fr;gap:14px}
.cs-f-wire i{display:block;border:1px dashed rgb(3 105 161 / .45);background:rgb(3 105 161 / .08)}
.cs-f-wire i:first-child{grid-row:1 / -1}

.cs-f-dev{background:#0f172a;color:#f8fafc}
.cs-f-dev .cs-nav{background:#0f172a}
.cs-f-code{margin:8px 0 0;padding:24px 28px;background:#020617;border:1px solid rgb(125 211 252 / .25);color:#7dd3fc;font-family:"IBM Plex Mono",monospace;font-size:20px;line-height:1.45;max-width:640px;white-space:pre-wrap}

.cs-f-seo{background:#fff}
.cs-f-rank{margin-top:12px;display:inline-flex;flex-direction:column;gap:4px;padding:20px 28px;border-left:4px solid var(--cta,#0369a1);background:#f1f5f9}
.cs-f-rank strong{font-size:56px;letter-spacing:-.04em;color:var(--cta,#0369a1);line-height:1}

.cs-f-social{background:linear-gradient(145deg,#0c4a6e 0%,#0f172a 55%,#020617 100%);color:#f8fafc}
.cs-f-social .cs-nav{background:transparent}

.cs-f-content{background:#f8fafc}
.cs-f-content blockquote{margin:8px 0 0;padding:0;font-size:32px;line-height:1.3;letter-spacing:-.02em;max-width:720px;color:#0f172a;border:0;font-weight:500}

.cs-f-custom{background:#111827;color:#f8fafc}
.cs-f-custom .cs-nav{background:#111827}

@container cs (max-width: 720px){
  .cs-stage{top:56px;bottom:64px;overflow:hidden}
  .cs-card{top:82%}
  .cs-label{top:clamp(12px,3cqw,24px);transform:none}
  .cs-big{font-size:14px}
  .cs-tag,.cs-cta{bottom:clamp(10px,2cqw,18px)}
}
@media (prefers-reduced-motion: reduce){
  .cs-cursor span,.cs-card::after,.cs-cta{transition:none}
}
`;
