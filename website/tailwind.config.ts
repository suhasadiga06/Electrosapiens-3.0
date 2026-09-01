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
        bg:       "#F5F0E8",
        surface:  "#EDE8DF",
        surface2: "#E3DDD3",
        border:   "#D0C9BD",
        text:     "#1C1C28",
        muted:    "#5C5C6E",
        accent:   "#1E40AF",
        accentH:  "#1E3A8A",
        warn:     "#B45309",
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