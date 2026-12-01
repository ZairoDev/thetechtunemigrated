import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0F172A",
          soft: "#334155",
        },
        cta: {
          DEFAULT: "#0369A1",
          hover: "#075985",
        },
        bg: "#F8FAFC",
        surface: "#F1F5F9",
        muted: {
          DEFAULT: "#475569",
          foreground: "var(--muted-foreground)",
        },
        border: "#E2E8F0",
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          DEFAULT: "#0F172A",
          soft: "#334155",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "IBM Plex Sans", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
      },
      animation: {
        marquee: "marquee var(--duration, 40s) linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
