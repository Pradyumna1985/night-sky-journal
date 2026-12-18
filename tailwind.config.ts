import type { Config } from "tailwindcss";
import { SKY_PALETTE } from "./src/lib/constants";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ...SKY_PALETTE,
        ink: "#050816",
        "night-blue": "#09112B",
        "deep-indigo": "#141A3A",
        "soft-violet": "#A7A0FF",
        "moon-silver": "#E8EAF6",
        "muted-moon": "#B8BED8",
        "star-gold": "#FFD98A",
        "warm-amber": "#F7B86C",
        "mist-teal": "#81D8D0",
        "sky-line": "rgba(232, 234, 246, 0.16)",
        "glass-navy": "rgba(11, 16, 39, 0.72)",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Nunito", "Inter", "ui-sans-serif", "sans-serif"],
      },
      fontSize: {
        body: ["1.125rem", { lineHeight: "1.75" }],
        caption: ["1rem", { lineHeight: "1.6" }],
      },
      backgroundImage: {
        hero:
          "radial-gradient(ellipse at 50% 42%, rgba(47, 48, 99, 0.5), transparent 44%), linear-gradient(180deg, #050816 0%, #09112b 58%, #11142b 100%)",
        "horizon-glow":
          "radial-gradient(ellipse at 50% 100%, rgba(106, 85, 148, 0.25), transparent 62%)",
        "glass-surface":
          "linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.025))",
      },
      boxShadow: {
        "soft-glow": "0 0 44px rgba(255, 217, 138, 0.12)",
        "violet-glow": "0 0 80px rgba(119, 112, 208, 0.16)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.45", transform: "scale(0.94)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "float-gently": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-0.45rem)" },
        },
        "draw-line": {
          to: { strokeDashoffset: "0" },
        },
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        "float-gently": "float-gently 7s ease-in-out infinite",
        "draw-line": "draw-line 1.8s ease-out forwards",
      },
      transitionTimingFunction: {
        "gentle-out": "cubic-bezier(0.2, 0.75, 0.25, 1)",
      },
    },
  },
  plugins: [],
} satisfies Config;
