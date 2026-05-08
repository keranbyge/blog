import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ossium: {
          bg: "#050505",
          panel: "#0f0f0f",
          accent: "#3b82f6"
        }
      },
      boxShadow: {
        glow: "0 0 70px rgba(59, 130, 246, 0.25)",
        soft: "0 20px 80px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)"
      }
    }
  },
  plugins: [typography]
};

export default config;
