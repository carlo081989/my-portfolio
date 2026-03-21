import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#06090d",
        surface: "#0b1117",
        ink: "#e7edf3",
        muted: "#97a3b6",
        line: "rgba(255,255,255,0.08)",
        accent: {
          DEFAULT: "#5ee7d2",
          soft: "#17353a",
          bright: "#7df3df"
        }
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px -32px rgba(0, 0, 0, 0.7)",
        glow: "0 0 0 1px rgba(94, 231, 210, 0.12), 0 20px 60px -30px rgba(24, 110, 106, 0.55)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
