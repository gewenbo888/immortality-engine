import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // abyssal navy substrate — the dark biological-cosmic deep
        void: {
          950: "#02050d",
          900: "#050a18",
          800: "#0a1226",
          700: "#101c36",
          600: "#172846",
          500: "#1f3458",
        },
        // vital — SOVEREIGN GOLD: immortality, preserved pattern, eternal flame (PRIMARY)
        vital: {
          600: "#c69a3a",
          500: "#e8c466",
          400: "#f3d77c",
          300: "#fae4a3",
        },
        // pulse — coral / blood-rose: the mortal heartbeat, the body, mortality
        pulse: {
          600: "#e44866",
          500: "#ff6b8a",
          400: "#ff89a4",
          300: "#ffb3c4",
        },
        // neuro — violet / amethyst: consciousness, mind, soul, digital substrate
        neuro: {
          600: "#6f5dde",
          500: "#9986ff",
          400: "#b3a4ff",
          300: "#d0c5ff",
        },
        // clinical — aurora cyan: medicine, data, cryo-preservation, AI diagnostics
        clinical: {
          600: "#1ea4d4",
          500: "#5ddcff",
          400: "#88e6ff",
          300: "#b6f0ff",
        },
        // bio — emerald / mint: regeneration, cellular renewal, stem cells
        bio: {
          600: "#1eb47e",
          500: "#4be3a3",
          400: "#78ecbb",
          300: "#a8f3d4",
        },
        // light text on void — cool warm-neutral
        ghost: {
          50: "#f6f3ea",
          100: "#ede7d6",
          200: "#cfc5ab",
          300: "#9a917a",
          500: "#665e4f",
          700: "#3a3528",
        },
      },
      fontFamily: {
        display: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        biocard: "inset 0 1px 0 rgba(243,215,124,0.08), 0 24px 60px -28px rgba(0,0,0,0.94)",
        glow: "0 0 40px -8px rgba(232,196,102,0.55)",
        glowclinical: "0 0 36px -8px rgba(93,220,255,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
