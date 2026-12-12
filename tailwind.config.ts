import type { Config } from "tailwindcss";

const inter = ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"];

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: inter,
        mono: inter,
      },
      colors: {
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        background: "var(--bg)",
        // Tailwind's status hues are remapped to the pastel palette so existing
        // status badges and text keep their meaning while matching the theme.
        red: { 400: "#fda4af", 500: "#f8a1b0", 600: "#f08aa0" },
        orange: { 400: "#fdba74", 500: "#fbae6a", 600: "#f9a060" },
        yellow: { 400: "#fde68a", 500: "#fcd966", 600: "#f5c84b" },
        emerald: { 400: "#a7f3d0", 500: "#86efc0", 600: "#5fdcaa" },
        blue: { 400: "#93c5fd", 500: "#7fb8f9", 600: "#6aa8f0" },
        purple: { 400: "#d8b4fe", 500: "#c69cfc", 600: "#b382f5" },
      },
    },
  },
  plugins: [],
};
export default config;
