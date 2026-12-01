"use client";

import { useLayoutEffect, useEffect, useRef, useState } from "react";

type Pt = { x: number; y: number };

export type CablePhase = "extending" | "powered" | "retracting";

type ServiceBridgeProps = {
  accent: string;
  pulse: number;
  activeId: string;
  stageRef: React.RefObject<HTMLElement | null>;
  /** `extending` draws out; `retracting` pulls back then fires onRetracted. */
  phase?: CablePhase;
  reduceMotion?: boolean;
  onConnected?: () => void;
  onRetracted?: () => void;
};

/** Drawer (right) → laptop right-flank port. Final segment slides sideways into the chassis. */
function buildPath(start: Pt, end: Pt): string {
  const dx = start.x - end.x;
  const dy = end.y - start.y;
  const sag = Math.min(42, Math.max(14, Math.abs(dx) * 0.12));
  /* Rise out of the drawer, hold altitude, then dive horizontally into the side port. */
  const c1: Pt = {
    x: start.x - dx * 0.28,
    y: start.y + sag * 0.45 + dy * 0.05,
  };
  const c2: Pt = {
    x: end.x + Math.min(72, Math.max(36, Math.abs(dx) * 0.34)),
    y: end.y - Math.min(10, Math.abs(dy) * 0.08),
  };
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function ServiceBridge({
  pulse,
  activeId,
  stageRef,
  phase = "extending",
  reduceMotion = false,
  onConnected,
  onRetracted,
}: ServiceBridgeProps) {
  const jacketRef = useRef<SVGPathElement | null>(null);
  const braidRef = useRef<SVGPathElement | null>(null);
  const coreRef = useRef<SVGPathElement | null>(null);
  const onConnectedRef = useRef(onConnected);
  const onRetractedRef = useRef(onRetracted);
  const connectedFired = useRef(false);
  const retractFired = useRef(false);
  const anchorsRef = useRef<{
    socketExit: Pt;
    socketInset: Pt;
    portMouth: Pt;
    portInset: Pt;
  } | null>(null);

  const [size, setSize] = useState({ w: 0, h: 0 });
  const [socketExit, setSocketExit] = useState<Pt>({ x: 0, y: 0 });
  const [portMouth, setPortMouth] = useState<Pt>({ x: 0, y: 0 });
  const [portInset, setPortInset] = useState<Pt>({ x: 0, y: 0 });
  const [path, setPath] = useState("");
  const [ready, setReady] = useState(false);
  const [plugged, setPlugged] = useState(false);
  const [pulsing, setPulsing] = useState(false);
  const [headsVisible, setHeadsVisible] = useState(false);
  /** 0 = tip at mouth, 1 = seated inside port. */
  const [seat, setSeat] = useState(0);

  useEffect(() => {
    onConnectedRef.current = onConnected;
  }, [onConnected]);
  useEffect(() => {
    onRetractedRef.current = onRetracted;
  }, [onRetracted]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const box = stage.getBoundingClientRect();
      if (box.width < 8 || box.height < 8) return;

      const fromEl =
        stage.querySelector('[data-drawer-socket="true"]') ??
        stage.querySelector("[data-bridge-anchor]");
      const toEl = stage.querySelector("[data-charge-port]");
      if (!fromEl || !toEl) {
        setReady(false);
        return;
      }

      const socket = fromEl.getBoundingClientRect();
      const port = toEl.getBoundingClientRect();
      if (socket.width < 2 || socket.height < 2) {
        setReady(false);
        return;
      }

      /* Floor outlet centre — cable lifts out of the tray toward the laptop. */
      const sExit: Pt = {
        x: socket.left - box.left + socket.width * 0.5,
        y: socket.top - box.top + socket.height * 0.5,
      };
      const sInset: Pt = {
        x: sExit.x + 6,
        y: sExit.y + 4,
      };

      /* Right-flank port: mouth on outer face, inset deep into chassis for a plugged feel. */
      const pMouth: Pt = {
        x: port.left - box.left + port.width * 0.95,
        y: port.top - box.top + port.height * 0.5,
      };
      const pInset: Pt = {
        x: port.left - box.left + port.width * 0.15,
        y: port.top - box.top + port.height * 0.5,
      };

      if (!(sExit.x > pMouth.x + 16)) {
        setReady(false);
        return;
      }

      anchorsRef.current = {
        socketExit: sExit,
        socketInset: sInset,
        portMouth: pMouth,
        portInset: pInset,
      };

      /* Path ends at the inset so the wire visually enters the side port. */
      setSize({ w: Math.round(box.width), h: Math.round(box.height) });
      setSocketExit(sExit);
      setPortMouth(pMouth);
      setPortInset(pInset);
      setPath(buildPath(sExit, pInset));
      setReady(true);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    /* Remeasure through lid open + cable seat so the arc stays glued to the port. */
    const delays = reduceMotion
      ? [40, 120, 280, 500]
      : [50, 140, 280, 480, 750, 1000, 1300, 1700];
    const timers = delays.map((ms) => window.setTimeout(measure, ms));
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pulse, activeId, stageRef, reduceMotion, phase]);

  /* Keep path glued to live anchors while seated / resizing. */
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!ready || !stage) return;
    const fromEl =
      stage.querySelector('[data-drawer-socket="true"]') ??
      stage.querySelector("[data-bridge-anchor]");
    const toEl = stage.querySelector("[data-charge-port]");
    if (!fromEl || !toEl) return;
    const box = stage.getBoundingClientRect();
    const socket = fromEl.getBoundingClientRect();
    const port = toEl.getBoundingClientRect();
    const s: Pt = {
      x: socket.left - box.left + socket.width * 0.5,
      y: socket.top - box.top + socket.height * 0.5,
    };
    const pMouth: Pt = {
      x: port.left - box.left + port.width * 0.95,
      y: port.top - box.top + port.height * 0.5,
    };
    const pInset: Pt = {
      x: port.left - box.left + port.width * 0.15,
      y: port.top - box.top + port.height * 0.5,
    };
    anchorsRef.current = {
      socketExit: s,
      socketInset: { x: s.x + 6, y: s.y + 4 },
      portMouth: pMouth,
      portInset: pInset,
    };
    setPath(buildPath(s, pInset));
    setSocketExit(s);
    setPortMouth(pMouth);
    setPortInset(pInset);
  }, [ready, size.w, size.h, plugged, pulsing, stageRef]);

  useLayoutEffect(() => {
    const jacket = jacketRef.current;
    const braid = braidRef.current;
    const core = coreRef.current;
    if (!jacket || !ready || !path) return;

    const len = Math.max(1, jacket.getTotalLength());
    const nodes = [jacket, braid, core].filter(Boolean) as SVGPathElement[];

    connectedFired.current = false;
    retractFired.current = false;

    const finishConnect = () => {
      if (connectedFired.current) return;
      connectedFired.current = true;
      setPlugged(true);
      setPulsing(true);
      onConnectedRef.current?.();
    };

    const finishRetract = () => {
      if (retractFired.current) return;
      retractFired.current = true;
      setPlugged(false);
      setPulsing(false);
      setSeat(0);
      onRetractedRef.current?.();
    };

    if (reduceMotion) {
      nodes.forEach((node) => {
        node.style.transition = "none";
        node.style.strokeDasharray = `${len}`;
        node.style.strokeDashoffset = phase === "retracting" ? `${len}` : "0";
      });
      if (phase === "retracting") {
        setHeadsVisible(false);
        setSeat(0);
        finishRetract();
      } else {
        setHeadsVisible(true);
        setSeat(1);
        finishConnect();
      }
      return;
    }

    if (phase === "retracting") {
      setPulsing(false);
      setPlugged(false);
      setHeadsVisible(true);
      setSeat(1);
      nodes.forEach((node) => {
        node.style.strokeDasharray = `${len}`;
        node.style.strokeDashoffset = "0";
        node.style.transition = "none";
      });
      void jacket.getBoundingClientRect();

      /* Unseat tip, then retract cable. */
      const tUnseat = window.setTimeout(() => setSeat(0), 40);
      const tHide = window.setTimeout(() => setHeadsVisible(false), 280);
      requestAnimationFrame(() => {
        window.setTimeout(() => {
          nodes.forEach((node) => {
            node.style.transition = "stroke-dashoffset 0.65s ease-in";
            node.style.strokeDashoffset = `${len}`;
          });
        }, 220);
      });
      const tDone = window.setTimeout(finishRetract, 920);
      return () => {
        window.clearTimeout(tUnseat);
        window.clearTimeout(tHide);
        window.clearTimeout(tDone);
      };
    }

    /* Extending: draw cable → show tip → seat into port → pulse */
    setPlugged(false);
    setPulsing(false);
    setHeadsVisible(false);
    setSeat(0);
    nodes.forEach((node) => {
      node.style.transition = "none";
      node.style.strokeDasharray = `${len}`;
      node.style.strokeDashoffset = `${len}`;
    });
    void jacket.getBoundingClientRect();
    requestAnimationFrame(() => {
      nodes.forEach((node) => {
        node.style.transition = "stroke-dashoffset 0.8s cubic-bezier(0.22, 0.8, 0.28, 1)";
        node.style.strokeDashoffset = "0";
      });
    });

    const tHeads = window.setTimeout(() => setHeadsVisible(true), 560);
    const tSeat = window.setTimeout(() => setSeat(1), 720);
    const tPlug = window.setTimeout(() => setPlugged(true), 920);
    const tPulse = window.setTimeout(() => {
      setPulsing(true);
      finishConnect();
    }, 1080);

    return () => {
      window.clearTimeout(tHeads);
      window.clearTimeout(tSeat);
      window.clearTimeout(tPlug);
      window.clearTimeout(tPulse);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pulse, ready, reduceMotion, phase]);

  if (!ready || !path || size.w < 1) return null;

  const coreGrad = `svcCableCore-${pulse}-${activeId}`;
  const depthGrad = `svcCableDepth-${pulse}-${activeId}`;
  const gold = "#F5C451";
  const goldHot = "#FFE9A8";
  const live = pulsing && phase !== "retracting";

  const tipX = lerp(portMouth.x, portInset.x, seat);
  const tipY = lerp(portMouth.y, portInset.y, seat);

  return (
    <svg
      className="svc-bridge-svg"
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      aria-hidden
      key={`${pulse}-${activeId}`}
      style={{ ["--svc-bridge" as string]: gold }}
      data-cable-phase={phase}
      data-cable-plugged={plugged ? "1" : "0"}
    >
      <defs>
        <linearGradient
          id={coreGrad}
          gradientUnits="userSpaceOnUse"
          x1={socketExit.x}
          y1={socketExit.y}
          x2={portInset.x}
          y2={portInset.y}
        >
          <stop offset="0%" stopColor={gold} stopOpacity="0.2" />
          <stop offset="40%" stopColor={goldHot} stopOpacity="1" />
          <stop offset="100%" stopColor={gold} stopOpacity="0.3" />
        </linearGradient>
        <linearGradient
          id={depthGrad}
          gradientUnits="userSpaceOnUse"
          x1={socketExit.x}
          y1={socketExit.y + 6}
          x2={portInset.x}
          y2={portInset.y + 6}
        >
          <stop offset="0%" stopColor="rgba(0,0,0,0)" />
          <stop offset="50%" stopColor="rgba(0,0,0,0.35)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
        </linearGradient>
        <filter id={`svcZapGlow-${pulse}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`svcCableSoft-${pulse}`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft depth shadow under the cable for a slight 3D read */}
      <path
        d={path}
        fill="none"
        stroke={`url(#${depthGrad})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        transform="translate(0 3)"
        opacity={0.55}
        filter={`url(#svcCableSoft-${pulse})`}
      />

      {/* Soft golden channel */}
      <path
        ref={jacketRef}
        className="svc-cable-jacket"
        d={path}
        fill="none"
        stroke="rgba(245, 196, 81, 0.16)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        ref={braidRef}
        className="svc-cable-braid"
        d={path}
        fill="none"
        stroke="rgba(255, 233, 168, 0.32)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        ref={coreRef}
        className={`svc-cable-core${pulsing ? " svc-cable-core--live" : ""}`}
        d={path}
        fill="none"
        stroke={`url(#${coreGrad})`}
        strokeWidth="1.55"
        strokeLinecap="round"
        opacity={pulsing || phase === "retracting" ? undefined : 0.16}
      />

      {/* Flowing golden zap — electricity / electrons along the arc */}
      <path
        className={`svc-cable-stream${live ? " svc-cable-stream--live" : ""}`}
        d={path}
        fill="none"
        stroke={goldHot}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="3 9 1 11"
        opacity={live ? 0.95 : 0}
        filter={`url(#svcZapGlow-${pulse})`}
      />

      {!reduceMotion &&
        live &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <g
            key={i}
            className="svc-cable-electron svc-cable-zap-bead"
            style={{
              offsetPath: `path("${path}")`,
              offsetRotate: "auto",
              animationDelay: `${i * 0.26}s`,
              animationDuration: `${1.55 + (i % 3) * 0.12}s`,
            }}
            filter={`url(#svcZapGlow-${pulse})`}
          >
            <path
              d="M5.2 0 0 5.6h3.5l-.4 3.2 4.1-4.9h-3.5L5.2 0z"
              fill={i % 2 === 0 ? goldHot : gold}
              transform="translate(-4.2 -4.2)"
            />
          </g>
        ))}

      {/* MagSafe-style tip — seats into the right-side chassis port */}
      {headsVisible && (
        <g
          className={`svc-cable-tip svc-cable-tip--laptop${plugged ? " svc-cable-tip--plugged" : ""}`}
          transform={`translate(${tipX.toFixed(1)} ${tipY.toFixed(1)})`}
          opacity={headsVisible ? 1 : 0}
        >
          <ellipse
            className="svc-cable-port-glow"
            cx="-2"
            cy="0"
            rx="10"
            ry="9"
            fill="rgba(255, 233, 168, 0.22)"
            opacity={plugged ? 1 : 0.35}
          />
          <g className="svc-cable-tip__body">
            {/* Cable collar */}
            <rect x="2" y="-4.5" width="9" height="9" rx="2.2" fill="#2a2622" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
            <rect x="3" y="-3.2" width="7" height="6.4" rx="1.6" fill="#3d3732" />
            {/* MagSafe head — flat against the port */}
            <rect x="-7" y="-5.5" width="10" height="11" rx="2.4" fill="#1a1816" stroke="rgba(245,196,81,0.35)" strokeWidth="0.7" />
            <rect x="-5.5" y="-3.8" width="7" height="7.6" rx="1.6" fill="#0e0d0c" />
          </g>
          <g className="svc-cable-tip__pin">
            <rect x="-9.5" y="-2.2" width="4" height="4.4" rx="1" fill={live ? goldHot : gold} opacity={0.95} />
            <circle cx="-10.2" cy="0" r="1.35" fill={live ? goldHot : gold} />
          </g>
        </g>
      )}
    </svg>
  );
}
