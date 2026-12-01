/** Shared cinematic stage tokens — match hero purple expand / depth card. */
export const CINEMATIC_STAGE_STYLES = `
  .tt-cinematic .film-grain {
    position: absolute; inset: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 50; opacity: 0.035; mix-blend-mode: overlay;
    background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23n)"/></svg>');
  }

  .tt-cinematic .cine-ambient {
    position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden;
  }
  .tt-cinematic .cine-ambient::before,
  .tt-cinematic .cine-ambient::after {
    content: ""; position: absolute; border-radius: 50%; filter: blur(110px); opacity: 0.35;
  }
  .tt-cinematic .cine-ambient::before {
    width: 36vw; height: 36vw; max-width: 420px; max-height: 420px;
    top: -10%; left: -8%;
    background: radial-gradient(circle, rgba(184, 90, 168, 0.14) 0%, transparent 70%);
  }
  .tt-cinematic .cine-ambient::after {
    width: 40vw; height: 40vw; max-width: 460px; max-height: 460px;
    bottom: -14%; right: -10%;
    background: radial-gradient(circle, rgba(201, 160, 192, 0.1) 0%, transparent 70%);
  }

  /* Services — deep black + soft purple/magenta ambient (no muddy wash) */
  .tt-services.tt-cinematic {
    background: #030303 !important;
  }
  .tt-services .cine-ambient::before {
    opacity: 0.55;
    filter: blur(120px);
    background: radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, transparent 68%);
  }
  .tt-services .cine-ambient::after {
    opacity: 0.45;
    filter: blur(130px);
    background: radial-gradient(circle, rgba(192, 38, 211, 0.16) 0%, transparent 70%);
  }
  .tt-services .premium-depth-card {
    background: #050505;
    border-color: rgba(168, 85, 247, 0.14);
    box-shadow:
      0 40px 100px -20px rgba(0, 0, 0, 0.95),
      0 0 0 1px rgba(168, 85, 247, 0.08),
      inset 0 1px 1px rgba(255, 255, 255, 0.06);
  }
  .tt-services .phone-stage-bg {
    background:
      radial-gradient(ellipse 55% 45% at 22% 38%, rgba(168, 85, 247, 0.14) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 78% 62%, rgba(192, 38, 211, 0.1) 0%, transparent 58%),
      radial-gradient(ellipse 80% 60% at 50% 100%, rgba(0, 0, 0, 0.5) 0%, transparent 55%),
      #050505;
  }

  .tt-cinematic .bg-grid-theme {
    background-size: 60px 60px;
    background-image:
      linear-gradient(to right, rgba(245,245,245,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(245,245,245,0.05) 1px, transparent 1px);
    mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  .tt-cinematic .text-silver-matte {
    background: linear-gradient(180deg, #F5F5F5 0%, #D4B0CC 50%, #B85AA8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0px 4px 10px rgba(184, 90, 168, 0.14));
  }

  .tt-cinematic .text-3d-matte {
    color: #f5f5f5;
    text-shadow:
      0 10px 30px rgba(245,245,245,0.2),
      0 2px 4px rgba(245,245,245,0.1);
  }

  .tt-cinematic .premium-depth-card {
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

  .tt-cinematic .phone-stage-bg {
    position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
    opacity: 0;
    background:
      radial-gradient(ellipse 70% 55% at 50% 42%, rgba(184, 90, 168, 0.22) 0%, transparent 62%),
      radial-gradient(ellipse 90% 70% at 50% 100%, rgba(0, 0, 0, 0.55) 0%, transparent 55%),
      linear-gradient(165deg, #3a2f3a 0%, #2a222c 38%, #1a151c 100%);
  }

  .tt-cinematic .cine-scroll-hint {
    position: absolute; bottom: 1.75rem; left: 50%; z-index: 30;
    transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.35rem;
    pointer-events: none; color: rgba(226,200,220,0.7);
  }
  .tt-cinematic .cine-scroll-hint-label {
    font-size: 0.7rem; letter-spacing: 0.18em; text-transform: uppercase; font-weight: 600;
  }

  .tt-cinematic .pin-spacer,
  .tt-cinematic [data-pin-spacer] {
    background: #050505 !important;
  }
`;
