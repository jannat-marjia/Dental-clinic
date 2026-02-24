import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0ea5e9", // teal/blue
          dark: "#0369a1",
          light: "#e0f2fe"
        },
        background: {
          DEFAULT: "#f9fafb",
          subtle: "#f3f4f6"
        }
      },
      boxShadow: {
        "soft-card": "0 18px 45px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

