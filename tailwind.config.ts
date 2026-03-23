import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        gold: {
          DEFAULT: "#B8860B",
          300: "#D4AF37",
          400: "#C89B3C",
          500: "#B8860B",
          700: "#7A5A08"
        }
      },
      boxShadow: {
        gold: "0 0 24px rgba(184,134,11,0.45)"
      }
    }
  },
  plugins: []
};

export default config;
