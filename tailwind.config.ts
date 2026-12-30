import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{tsx,ts}", "./components/**/*.{tsx,ts}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          soft: "rgb(var(--ink-soft) / <alpha-value>)",
          muted: "rgb(var(--muted) / <alpha-value>)",
        },
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        pine: {
          DEFAULT: "rgb(var(--pine) / <alpha-value>)",
          deep: "rgb(var(--pine-deep) / <alpha-value>)",
          soft: "rgb(var(--pine-soft) / <alpha-value>)",
        },
        clay: {
          DEFAULT: "rgb(var(--clay) / <alpha-value>)",
          deep: "rgb(var(--clay-deep) / <alpha-value>)",
        },
        sand: {
          DEFAULT: "rgb(var(--sand) / <alpha-value>)",
          soft: "rgb(var(--sand-soft) / <alpha-value>)",
        },
        sage: {
          DEFAULT: "rgb(var(--sage) / <alpha-value>)",
          deep: "rgb(var(--sage-deep) / <alpha-value>)",
        },
        plum: {
          DEFAULT: "rgb(var(--plum) / <alpha-value>)",
          soft: "rgb(var(--plum-soft) / <alpha-value>)",
        },
        blush: "rgb(var(--blush) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgb(20 34 29 / 0.04), 0 10px 30px -14px rgb(20 34 29 / 0.14)",
        lift: "0 2px 4px rgb(20 34 29 / 0.05), 0 26px 56px -24px rgb(20 34 29 / 0.26)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -10px, 0) rotate(1.2deg)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        drift: "drift 10s ease-in-out infinite",
      },
    },
  },
} satisfies Config;
