import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1C1917",
          900: "#0C0A09",
          800: "#1C1917",
          700: "#292524",
          600: "#44403C",
        },
        gold: {
          DEFAULT: "#A16207",
          light: "#CA8A04",
          soft: "#EAB308",
          pale: "#FEF9C3",
        },
        sand: {
          DEFAULT: "#FAFAF9",
          100: "#F5F5F4",
          200: "#E7E5E4",
          300: "#D6D3D1",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(28, 25, 23, 0.12)",
        lift: "0 24px 60px -20px rgba(28, 25, 23, 0.22)",
      },
      backgroundImage: {
        "gold-grad": "linear-gradient(135deg, #CA8A04 0%, #A16207 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
