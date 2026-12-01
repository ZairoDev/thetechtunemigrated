"use client";

/**
 * Service cabinet — hairline Cabinet geometry (slab / hull / prism / springs),
 * N drawers = services, service title on each face. Stock npm figure is fixed
 * at 12 blades; pitch scales as 12/N (5 → 2.4× height).
 */

import { useEffect, useRef } from "react";

export type ServiceCabinetItem = {
  id: string;
  title: string;
  /** Soft face tint — brand color without shouting. */
  accent?: string;
};

export type DrawerOrigin = { id: string; x: number; y: number };

type ServiceCabinetProps = {
  items: readonly ServiceCabinetItem[];
  activeId?: string;
  /** Drawer held open (selected service). */
  heldOpenId?: string | null;
  /** Block pointer (unused in side-by-side mode; kept for API). */
  locked?: boolean;
  onSelect?: (id: string) => void;
  /** Fired on click — selection / optional flight origin. */
  onActivate?: (origin: DrawerOrigin) => void;
  /** Fired once a drawer spring settles at full open (hover or click). */
  onOpenComplete?: (id: string) => void;
  reduceMotion?: boolean;
  className?: string;
};

type Vec2 = [number, number];
type Sample = { u: number; v: number; nu: number; nv: number };
type Ring = Sample[];
type Cam = { az: number; k: number; S: number; ox: number; oy: number };
type Spring = { x: number; v: number; t: number; k: number; c: number; m: number; eps: number };
type Solid = { g: SVGGElement; sil: SVGPathElement; cr: SVGPathElement };
type Projector = (x: number, y: number, z: number) => Vec2;

const STOCK = 12;
const rad = (d: number) => (d * Math.PI) / 180;
const r2 = (n: number) => Math.round(n * 100) / 100;
const poly = (pts: Vec2[]) => "M" + pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L") + "Z";
const seg = (a: Vec2, b: Vec2) => `M${r2(a[0])} ${r2(a[1])}L${r2(b[0])} ${r2(b[1])}`;
const open = (pts: Vec2[]) =>
  pts.length < 2 ? "" : "M" + pts.map((p) => `${r2(p[0])} ${r2(p[1])}`).join("L");
const inner = (q: Sample) => 0.375 * q.nu + 0.307 * q.nv > 0;

function Cam(azDeg: number, k: number, S: number): Cam {
  return { az: rad(azDeg), k, S, ox: 0, oy: 0 };
}

function proj(C: Cam): Projector {
  const c = Math.cos(C.az);
  const s = Math.sin(C.az);
  const zf = Math.sqrt(1 - C.k * C.k);
  return (x, y, z) => {
    const X = x * c - y * s;
    const Y = x * s + y * c;
    return [C.ox + C.S * X, C.oy + C.S * (Y * C.k - z * zf)];
  };
}

function fit(C: Cam, pts: [number, number, number][], cx: number, cy: number) {
  C.ox = 0;
  C.oy = 0;
  const P = proj(C);
  let a = 1e9,
    b = -1e9,
    c = 1e9,
    d = -1e9;
  for (const p of pts) {
    const q = P(p[0], p[1], p[2]);
    a = Math.min(a, q[0]);
    b = Math.max(b, q[0]);
    c = Math.min(c, q[1]);
    d = Math.max(d, q[1]);
  }
  C.ox = cx - (a + b) / 2;
  C.oy = cy - (c + d) / 2;
}

function rrect(u0: number, v0: number, u1: number, v1: number, r: number, n = 4): Ring {
  r = Math.max(0, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2));
  const out: Ring = [];
  for (const [cu, cv, a0] of [
    [u1 - r, v1 - r, 0],
    [u0 + r, v1 - r, 90],
    [u0 + r, v0 + r, 180],
    [u1 - r, v0 + r, 270],
  ] as const) {
    for (let k = 0; k <= n; k++) {
      const a = rad(a0 + (90 * k) / n);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      out.push({ u: cu + r * ca, v: cv + r * sa, nu: ca, nv: sa });
    }
  }
  return out;
}

function hull(input: Vec2[]): Vec2[] {
  const pts = input.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Vec2, a: Vec2, b: Vec2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Vec2[] = [];
  const up: Vec2[] = [];
  for (const p of pts) {
    while (lo.length > 1 && cross(lo[lo.length - 2]!, lo[lo.length - 1]!, p) <= 0) lo.pop();
    lo.push(p);
  }
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]!;
    while (up.length > 1 && cross(up[up.length - 2]!, up[up.length - 1]!, p) <= 0) up.pop();
    up.push(p);
  }
  lo.pop();
  up.pop();
  return lo.concat(up);
}

function facing(C: Cam) {
  const s = Math.sin(C.az);
  const c = Math.cos(C.az);
  return (q: Sample) => q.nu * s + q.nv * c >= -1e-6;
}

function run(ring: Ring, keep: (q: Sample) => boolean): Ring {
  const n = ring.length;
  let s = -1;
  for (let i = 0; i < n; i++) {
    if (keep(ring[i]!) && !keep(ring[(i + n - 1) % n]!)) {
      s = i;
      break;
    }
  }
  if (s < 0) return keep(ring[0]!) ? ring.slice() : [];
  const out: Ring = [];
  for (let k = 0; k < n && keep(ring[(s + k) % n]!); k++) out.push(ring[(s + k) % n]!);
  return out;
}

function ringAt(P: Projector, ring: Ring, z: number): Vec2[] {
  return ring.map((q) => P(q.u, q.v, z));
}

function prism(
  P: Projector,
  front: (q: Sample) => boolean,
  ring: Ring,
  inset: Ring | null,
  z0: number,
  z1: number,
) {
  return {
    sil: poly(hull(ringAt(P, ring, z1).concat(ringAt(P, ring, z0)))),
    crease: inset ? open(ringAt(P, run(inset, front), z1)) : "",
  };
}

function rings(x0: number, y0: number, x1: number, y1: number, r: number, b: number): [Ring, Ring] {
  return [rrect(x0, y0, x1, y1, r), rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.3, r - b))];
}

function slab(P: Projector, ring: Ring, inset: Ring | null, y0: number, y1: number) {
  const at = (r: Ring, y: number) => r.map((q): Vec2 => P(q.u, y, q.v));
  return {
    sil: poly(hull(at(ring, y0).concat(at(ring, y1)))),
    crease: inset ? open(at(run(inset, inner), y1)) : "",
  };
}

function spring(x: number): Spring {
  return { x, v: 0, t: x, k: 100, c: 18, m: 1, eps: 0.02 };
}

function stepS(sp: Spring, dt: number, reduced: boolean) {
  if (reduced) {
    sp.x = sp.t;
    sp.v = 0;
    return false;
  }
  const n = Math.max(1, Math.ceil(dt * 240));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    const a = (-sp.k * (sp.x - sp.t) - sp.c * sp.v) / sp.m;
    sp.v += a * h;
    sp.x += sp.v * h;
  }
  if (Math.abs(sp.x - sp.t) < sp.eps && Math.abs(sp.v) < sp.eps * 10) {
    sp.x = sp.t;
    sp.v = 0;
    return false;
  }
  return true;
}

const NS = "http://www.w3.org/2000/svg";

function mk(tag: string, attrs: Record<string, string | number> | null, parent: Element) {
  const e = document.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent.appendChild(e);
  return e;
}

function solid(parent: Element): Solid {
  const g = mk("g", {}, parent) as SVGGElement;
  return {
    g,
    sil: mk("path", { class: "sil" }, g) as SVGPathElement,
    cr: mk("path", { class: "nf lo" }, g) as SVGPathElement,
  };
}

function put(el: Solid, s: { sil: string; crease: string }) {
  el.sil.setAttribute("d", s.sil);
  el.cr.setAttribute("d", s.crease);
}

function place(el: SVGElement, q: Vec2) {
  el.setAttribute("cx", String(r2(q[0])));
  el.setAttribute("cy", String(r2(q[1])));
}

export default function ServiceCabinet({
  items,
  activeId,
  heldOpenId = null,
  locked = false,
  onSelect,
  onActivate,
  onOpenComplete,
  reduceMotion = false,
  className = "",
}: ServiceCabinetProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelect);
  const onActivateRef = useRef(onActivate);
  const onOpenCompleteRef = useRef(onOpenComplete);
  const activeRef = useRef(activeId);
  const heldRef = useRef(heldOpenId);
  const lockedRef = useRef(locked);
  const reduceRef = useRef(reduceMotion);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    onActivateRef.current = onActivate;
  }, [onActivate]);
  useEffect(() => {
    onOpenCompleteRef.current = onOpenComplete;
  }, [onOpenComplete]);
  useEffect(() => {
    activeRef.current = activeId;
  }, [activeId]);
  useEffect(() => {
    heldRef.current = heldOpenId;
  }, [heldOpenId]);
  useEffect(() => {
    lockedRef.current = locked;
  }, [locked]);
  useEffect(() => {
    reduceRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || items.length === 0) return;

    const N = items.length;
    const scale = STOCK / N;
    const U = 10.4 * scale;
    const BH = 9.6 * scale * 0.94;
    const W = 84;
    const EAR = 4;
    const FT = 2;
    const D = 44;
    const OUT = 26;
    const X0 = -10;
    const X1 = W + 10;
    const Z0 = 6;
    const ZB = 11;
    const ZT = ZB + (N - 1) * U + BH;
    const H = ZT + 6;

    const C = Cam(45, 0.5, 1.55);
    const yo = D + FT + OUT;
    fit(
      C,
      [
        [X0, 0, 0],
        [X1, 0, H],
        [X1, D, 0],
        [X0, 0, H],
        [-EAR, yo, ZB],
        [-EAR, yo, ZT],
        [W + EAR, yo, ZB],
      ],
      200,
      166,
    );
    const P = proj(C);
    const front = facing(C);

    host.replaceChildren();
    host.setAttribute("data-hairline", "service-cabinet");
    host.setAttribute("role", "img");
    host.setAttribute(
      "aria-label",
      `Service cabinet with ${N} drawers: ${items.map((s) => s.title).join(", ")}`,
    );

    const svg = mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, host) as SVGSVGElement;
    const g = mk("g", {}, svg);

    const [pr, pi] = rings(X0 + 3, 3, X1 - 3, D - 3, 3, 1.2);
    put(solid(g), prism(P, front, pr, pi, 0, Z0));
    const [br, bi] = rings(X0, 0, X1, D, 3.5, 1.6);
    put(solid(g), prism(P, front, br, bi, Z0, H));

    const onFrontRing = (r: Ring) => r.map((q): Vec2 => P(q.u, D, q.v));
    const onSideRing = (r: Ring) => r.map((q): Vec2 => P(X1, q.u, q.v));
    mk(
      "path",
      {
        d:
          poly(onFrontRing(rrect(-7.6, ZB - 2.2, W + 7.6, ZT + 2.2, 2, 4))) +
          poly(onSideRing(rrect(5, Z0 + 7, D - 5, H - 7, 3, 4))),
        class: "lo nf",
      },
      g,
    );

    for (let i = 0; i < N; i++) {
      for (const x of [-5.8, W + 5.8]) {
        place(
          mk("circle", { r: 0.75, class: "dot off" }, g) as SVGCircleElement,
          P(x, D, ZB + i * U + BH / 2),
        );
      }
    }

    type Blade = {
      i: number;
      id: string;
      title: string;
      accent: string;
      z: number;
      body: Ring;
      face: Ring;
      faceIn: Ring;
      chassis: Solid;
      plate: Solid;
      marks: SVGPathElement;
      label: SVGTextElement;
      lamp: SVGCircleElement;
      /** Floor outlet laid flat inside the open drawer — cable origin. */
      socket: SVGGElement;
      socketPlate: SVGPathElement;
      socketRecess: SVGPathElement;
      socketHoles: SVGPathElement;
      socketSlot: SVGPathElement;
      socketAnchor: SVGCircleElement;
      sp: Spring;
      drawn: number;
      /** True after onOpenComplete fired for this full-open settle. */
      openedNotified: boolean;
    };

    const blades: Blade[] = [];
    const fontSize = Math.max(9, Math.min(13, BH * 0.4));

    for (let i = 0; i < N; i++) {
      const z = ZB + i * U;
      const gi = mk("g", {}, g);
      const accent = items[i]!.accent ?? "#A855F7";
      blades.push({
        i,
        id: items[i]!.id,
        title: items[i]!.title,
        accent,
        z,
        body: rrect(0, z + 0.4, W, z + BH - 0.4, 1.6, 4),
        face: rrect(-EAR, z, W + EAR, z + BH, 2, 4),
        faceIn: rrect(-EAR + 0.8, z + 0.8, W + EAR - 0.8, z + BH - 0.8, 1.2, 4),
        chassis: solid(gi),
        plate: solid(gi),
        marks: mk("path", { class: "lo nf" }, gi) as SVGPathElement,
        label: mk(
          "text",
          {
            class: "svc-label",
            "text-anchor": "middle",
            "dominant-baseline": "middle",
            "font-size": fontSize,
            "font-family": "var(--font-ibm-plex-sans), IBM Plex Sans, system-ui, sans-serif",
            "font-weight": 600,
            fill: "var(--hl-hi)",
          },
          gi,
        ) as SVGTextElement,
        lamp: mk("circle", { r: 1.1, class: "dot off" }, gi) as SVGCircleElement,
        ...(() => {
          /* Flat white outlet on each drawer’s open-tray floor. */
          const gSocket = mk("g", {
            class: "svc-drawer-socket",
            opacity: "0",
            visibility: "hidden",
          }, gi) as SVGGElement;
          const plate = mk(
            "path",
            { class: "svc-drawer-socket__plate", fill: "#F7F3FA", "stroke-width": "0" },
            gSocket,
          ) as SVGPathElement;
          const recess = mk(
            "path",
            { class: "svc-drawer-socket__recess", fill: "#C9C0D2", "stroke-width": "0" },
            gSocket,
          ) as SVGPathElement;
          const holes = mk(
            "path",
            { class: "svc-drawer-socket__holes", fill: "#1a1520", "stroke-width": "0" },
            gSocket,
          ) as SVGPathElement;
          const slot = mk(
            "path",
            { class: "svc-drawer-socket__slot", fill: "#0a0810", "stroke-width": "0" },
            gSocket,
          ) as SVGPathElement;
          const anchor = mk(
            "circle",
            {
              class: "svc-drawer-socket__anchor",
              r: "3.5",
              fill: "#A855F7",
              opacity: "0.01",
              "data-drawer-socket": "false",
            },
            gSocket,
          ) as SVGCircleElement;
          return {
            socket: gSocket,
            socketPlate: plate,
            socketRecess: recess,
            socketHoles: holes,
            socketSlot: slot,
            socketAnchor: anchor,
          };
        })(),
        sp: spring(0),
        drawn: NaN,
        openedNotified: false,
      });
    }

    function truncate(title: string, max = 24) {
      return title.length <= max ? title : `${title.slice(0, max - 1)}…`;
    }

    function marks(b: Blade, y: number) {
      const z = b.z;
      const F = (r: Ring) => poly(r.map((q): Vec2 => P(q.u, y, q.v)));
      return (
        F(rrect(-3.4, z + BH * 0.22, -1.2, z + BH * 0.78, 1, 3)) +
        F(rrect(W + 1.2, z + BH * 0.22, W + 3.4, z + BH * 0.78, 1, 3))
      );
    }

    function drawBlade(b: Blade) {
      const o = b.sp.x;
      if (o === b.drawn) return;
      b.drawn = o;
      const yf = D + o + FT;
      const zm = b.z + BH / 2;
      const ch = slab(P, b.body, null, D, D + o + 0.5);
      put(b.chassis, { sil: ch.sil, crease: seg(P(W, D, zm), P(W, D + o, zm)) });
      put(b.plate, slab(P, b.face, b.faceIn, D + o, yf));
      /* Inactive drawers stay readable; active gets stronger accent. */
      b.chassis.sil.style.fill = `color-mix(in srgb, ${b.accent} 22%, var(--hl-plate))`;
      b.plate.sil.style.fill = `color-mix(in srgb, ${b.accent} 34%, var(--hl-plate))`;
      b.marks.setAttribute("d", marks(b, yf));
      place(b.lamp, P(W - 5, yf, zm));

      /*
       * Invisible energy anchor on open-drawer floor (no outlet plate).
       * Bridge measures this point; Zap nodes render in ServiceBridge.
       */
      const showSock = lit === b && o > OUT * 0.4;
      b.socket.style.opacity = "0";
      b.socket.style.visibility = "hidden";
      b.socketPlate.setAttribute("d", "");
      b.socketRecess.setAttribute("d", "");
      b.socketHoles.setAttribute("d", "");
      b.socketSlot.setAttribute("d", "");
      if (showSock) {
        const zFloor = b.z + 0.55;
        const y0 = D + 2.5;
        const y1 = D + o - 1.2;
        const cy = y0 * 0.4 + y1 * 0.6;
        const cx = W * 0.36;
        place(b.socketAnchor, P(cx, cy, zFloor + 0.12));
        b.socketAnchor.setAttribute("data-drawer-socket", "true");
        if (b.chassis.g.nextSibling !== b.socket) {
          b.chassis.g.parentNode?.insertBefore(b.socket, b.chassis.g.nextSibling);
        }
      } else {
        b.socketAnchor.setAttribute("data-drawer-socket", "false");
      }

      const mid = P(W / 2 - 4, yf, zm);
      const right = P(W / 2 + 12, yf, zm);
      const ang = (Math.atan2(right[1] - mid[1], right[0] - mid[0]) * 180) / Math.PI;
      b.label.setAttribute("x", String(r2(mid[0])));
      b.label.setAttribute("y", String(r2(mid[1])));
      b.label.setAttribute("transform", `rotate(${r2(ang)} ${r2(mid[0])} ${r2(mid[1])})`);
      b.label.textContent = truncate(b.title);
      if (lit !== b) {
        b.label.style.fill = "var(--hl-hi)";
        b.label.style.opacity = "0.92";
      }
    }

    let lit: Blade | null = null;
    function light(b: Blade) {
      if (b === lit) return;
      if (lit) {
        lit.plate.sil.classList.remove("hi");
        lit.plate.sil.removeAttribute("data-bridge-anchor");
        lit.socketAnchor.setAttribute("data-drawer-socket", "false");
        lit.socket.style.opacity = "0";
        lit.socket.style.visibility = "hidden";
        lit.label.classList.remove("svc-label--active");
        lit.lamp.setAttribute("class", "dot off");
        lit.lamp.style.fill = "";
        lit.plate.sil.style.fill = `color-mix(in srgb, ${lit.accent} 34%, var(--hl-plate))`;
        lit.label.style.fill = "var(--hl-hi)";
        lit.label.style.opacity = "0.92";
      }
      lit = b;
      lit.plate.sil.classList.add("hi");
      lit.plate.sil.setAttribute("data-bridge-anchor", "true");
      lit.label.classList.add("svc-label--active");
      lit.lamp.setAttribute("class", "dot");
      lit.lamp.style.fill = b.accent;
      lit.plate.sil.style.fill = `color-mix(in srgb, ${b.accent} 58%, #32283a)`;
      lit.label.style.fill = "#FFFFFF";
      lit.label.style.opacity = "1";
    }

    const activeIndex = () => {
      const id = activeRef.current;
      if (!id) return Math.min(N - 1, Math.floor(N / 2));
      const idx = items.findIndex((s) => s.id === id);
      return idx >= 0 ? idx : Math.min(N - 1, Math.floor(N / 2));
    };

    /** Discrete drawer index under the pointer — never a shared float across neighbours. */
    let over: number | null = null;

    function heldIndex() {
      const id = heldRef.current;
      if (!id) return -1;
      return items.findIndex((s) => s.id === id);
    }

    /** Screen-space face centre — live plate first, else SVG CTM. */
    function faceCenterScreen(b: Blade): { x: number; y: number } {
      const live = b.plate.sil.getBoundingClientRect();
      if (live.width > 12 && live.height > 8) {
        return {
          x: live.left + live.width / 2,
          y: live.top + live.height / 2,
        };
      }
      const mid = P(W / 2, D + OUT + FT, b.z + BH / 2);
      const pt = svg.createSVGPoint();
      pt.x = mid[0];
      pt.y = mid[1];
      const ctm = svg.getScreenCTM();
      if (ctm) {
        const sp = pt.matrixTransform(ctm);
        return { x: sp.x, y: sp.y };
      }
      const rect = svg.getBoundingClientRect();
      return {
        x: rect.left + (mid[0] / 400) * rect.width,
        y: rect.top + (mid[1] / 320) * rect.height,
      };
    }

    /** Hover opens one drawer; selected (held) stays open when pointer leaves. */
    function retarget() {
      const held = heldIndex();
      const hasActive = Boolean(activeRef.current);
      /* No hover, no hold, no active → all drawers closed (click-away). */
      const openIdx =
        over !== null ? over : held >= 0 ? held : hasActive ? activeIndex() : -1;

      for (const b of blades) {
        b.sp.t = b.i === openIdx ? OUT : 0;
      }

      if (openIdx >= 0) {
        light(blades[openIdx]!);
      } else if (lit) {
        lit.plate.sil.classList.remove("hi");
        lit.plate.sil.removeAttribute("data-bridge-anchor");
        lit.socketAnchor.setAttribute("data-drawer-socket", "false");
        lit.socket.style.opacity = "0";
        lit.socket.style.visibility = "hidden";
        lit.label.classList.remove("svc-label--active");
        lit.lamp.setAttribute("class", "dot off");
        lit.lamp.style.fill = "";
        lit.plate.sil.style.fill = `color-mix(in srgb, ${lit.accent} 34%, var(--hl-plate))`;
        lit.label.style.fill = "var(--hl-hi)";
        lit.label.style.opacity = "0.92";
        lit = null;
      }
    }

    const o0 = P(0, 0, 0);
    const E = [P(1, 0, 0), P(0, 1, 0), P(0, 0, 1)].map((p) => [p[0] - o0[0], p[1] - o0[1]] as Vec2);

    function onPlane(p: Vec2, axis: number, c: number): [number, number, number] {
      const axes = [0, 1, 2].filter((n) => n !== axis);
      const a = axes[0]!;
      const k = axes[1]!;
      const ea = E[a]!;
      const ek = E[k]!;
      const rx = p[0] - o0[0] - c * E[axis]![0];
      const ry = p[1] - o0[1] - c * E[axis]![1];
      const det = ea[0] * ek[1] - ea[1] * ek[0];
      const w: [number, number, number] = [0, 0, 0];
      w[axis] = c;
      w[a] = (rx * ek[1] - ry * ek[0]) / det;
      w[k] = (ea[0] * ry - ea[1] * rx) / det;
      return w;
    }

    /**
     * Hit test returns a discrete drawer index only.
     * Bands use the closed front plane so neighbouring drawers never share a hover region.
     */
    function hit(p: Vec2): number | null {
      for (let i = N - 1; i >= 0; i--) {
        /* Closed-face bands only — open drawer depth must not steal neighbour hits. */
        const q = onPlane(p, 1, D + FT);
        const z0 = ZB + i * U;
        const z1 = z0 + BH;
        if (q[0] >= -EAR && q[0] <= W + EAR && q[2] >= z0 && q[2] <= z1) return i;
      }

      const f = onPlane(p, 1, D + FT);
      if (f[0] >= -EAR && f[0] <= W + EAR && f[2] >= ZB && f[2] <= ZT) {
        for (let i = N - 1; i >= 0; i--) {
          const z0 = ZB + i * U;
          const z1 = z0 + BH;
          if (f[2] >= z0 && f[2] <= z1) return i;
        }
      }
      return null;
    }

    let raf = 0;
    let last = performance.now();
    let running = true;

    function frame(now: number) {
      if (!running) return;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      let moving = false;
      for (const b of blades) {
        if (stepS(b.sp, dt, reduceRef.current)) moving = true;
        drawBlade(b);
        /* Bridge waits for full open — not hover/click start. */
        if (b.sp.t === OUT && b.sp.x === OUT && b.sp.v === 0) {
          if (!b.openedNotified) {
            b.openedNotified = true;
            onOpenCompleteRef.current?.(b.id);
          }
        } else if (b.sp.t !== OUT) {
          b.openedNotified = false;
        }
      }
      if (moving) raf = requestAnimationFrame(frame);
      else raf = 0;
    }

    function wake() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function clientToSvg(clientX: number, clientY: number): Vec2 {
      const rect = svg.getBoundingClientRect();
      return [
        ((clientX - rect.left) / Math.max(1, rect.width)) * 400,
        ((clientY - rect.top) / Math.max(1, rect.height)) * 320,
      ];
    }

    function onMove(e: PointerEvent) {
      if (lockedRef.current) return;
      const next = hit(clientToSvg(e.clientX, e.clientY));
      if (next === over) return;
      over = next;
      if (next !== null) onSelectRef.current?.(items[next]!.id);
      retarget();
      wake();
    }

    function onLeave() {
      if (lockedRef.current) return;
      over = null;
      retarget();
      wake();
    }

    function onClick(e: PointerEvent) {
      if (lockedRef.current) return;
      const h = hit(clientToSvg(e.clientX, e.clientY));
      if (h === null) return;
      over = h;
      const next = items[h]!;
      const blade = blades[h]!;
      onSelectRef.current?.(next.id);
      retarget();
      wake();
      const origin = faceCenterScreen(blade);
      onActivateRef.current?.({ id: next.id, x: origin.x, y: origin.y });
    }

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onClick);

    light(blades[activeIndex()]!);
    retarget();
    for (const b of blades) drawBlade(b);
    wake();

    const syncHeld = () => {
      if (lockedRef.current) over = null;
      retarget();
      wake();
    };
    const mo = new MutationObserver(syncHeld);
    mo.observe(host, { attributes: true, attributeFilter: ["data-active", "data-held", "data-locked"] });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onClick);
      host.replaceChildren();
    };
  }, [items]);

  return (
    <div
      ref={hostRef}
      data-active={activeId ?? ""}
      data-held={heldOpenId ?? ""}
      data-locked={locked ? "1" : "0"}
      className={`svc-desk relative w-full touch-pan-y select-none ${className} ${locked ? "pointer-events-none" : ""}`}
      style={{
        aspectRatio: "5 / 4",
        /* Charcoal cabinet — clear on deep black, inactive drawers still readable. */
        ["--hairline-plate" as string]: "#45424c",
        ["--hairline-hi" as string]: "#F6F1F8",
        ["--hairline-edge" as string]: "#7a7384",
        ["--hairline-mid" as string]: "#5c5664",
        ["--hairline-lo" as string]: "#322f38",
        ["--hl-plate" as string]: "var(--hairline-plate)",
        ["--hl-hi" as string]: "var(--hairline-hi)",
        ["--hl-edge" as string]: "var(--hairline-edge)",
        ["--hl-mid" as string]: "var(--hairline-mid)",
        ["--hl-lo" as string]: "var(--hairline-lo)",
        ["--hl-sw" as string]: "1.1",
      }}
    />
  );
}
