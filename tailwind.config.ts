import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9",
        secondary: "#06b6d4",
        accent: "#f8fafc",
        background: "#0f172a",
        foreground: "#e2e8f0",
      },
    },
  },
  plugins: [],
};

export default config;
