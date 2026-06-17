import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Frost / dark-blue theme
        frost: {
          base: "#0A1228", // deep navy background
          surface: "#0F1A33", // raised panel navy
          accent: "#38BDF8", // icy cyan accent
          text: "#E2E8F0", // light slate (primary text on dark)
          ink: "#070D1C", // darkest navy (chips / wells)
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        frost: "0 8px 32px -10px rgba(56, 189, 248, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
