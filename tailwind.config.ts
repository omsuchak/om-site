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
        amberLounge: {
          50: "#FFF6E5",
          100: "#FFE4B8",
          200: "#FFC978",
          300: "#FFAA3D",
          400: "#F48A1D",
          500: "#D96B12",
          600: "#B54D0C",
          700: "#85350B",
          800: "#582209",
          900: "#2C1106",
          950: "#140804",
        },
        velvet: {
          950: "#0B0706",
          900: "#160D0B",
          800: "#261511",
          700: "#3E1F18",
          600: "#632B1E",
        },
        night: {
          950: "#04060D",
          900: "#080D1A",
          800: "#0F172A",
          700: "#18243E",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
