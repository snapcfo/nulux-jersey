import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--color-cream) / <alpha-value>)",
        stone: "rgb(var(--color-stone) / <alpha-value>)",
        blush: "rgb(var(--color-blush) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        taupe: "rgb(var(--color-taupe) / <alpha-value>)",
        clay: "rgb(var(--color-clay) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        "display-xl": ["var(--text-display-xl)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-lg": ["var(--text-display-lg)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        "display-md": ["var(--text-display-md)", { lineHeight: "1.12" }],
        "display-sm": ["var(--text-display-sm)", { lineHeight: "1.2" }],
        "body-lg": ["var(--text-body-lg)", { lineHeight: "1.7" }],
        body: ["var(--text-body)", { lineHeight: "1.7" }],
        "body-sm": ["var(--text-body-sm)", { lineHeight: "1.6" }],
        label: ["var(--text-label)", { lineHeight: "1.4", letterSpacing: "0.14em" }],
      },
      maxWidth: {
        editorial: "90rem",
      },
    },
  },
  plugins: [],
};
export default config;
