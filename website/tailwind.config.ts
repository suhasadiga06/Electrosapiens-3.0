import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:       "#0A0A0F",
        surface:  "#111118",
        surface2: "#1A1A26",
        border:   "#252535",
        text:     "#EEEEF5",
        muted:    "#8888A0",
        accent:   "#2563EB",
        accentH:  "#1D4ED8",
        warn:     "#F59E0B",
      },
      fontFamily: {
        sora:  ["var(--font-sora)",  "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        mono:  ["var(--font-mono)",  "monospace"],
      },
    },
  },
  plugins: [],
}

export default config