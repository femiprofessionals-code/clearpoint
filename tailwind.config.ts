import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./context/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#11201A",
        forest: "#173E2E",
        "forest-deep": "#0C271D",
        brass: "#A8792E",
        "brass-light": "#C9A14E",
        emerald: "#1E8C5E",
        "emerald-soft": "#E3F0E8",
        paper: "#F4F1E9",
        "paper-2": "#FBFAF5",
        card: "#FFFFFF",
        muted: "#5C6660",
        "muted-2": "#8A918B",
      },
      fontFamily: {
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(12,39,29,.05), 0 8px 30px rgba(12,39,29,.06)",
        lg2: "0 30px 70px rgba(12,39,29,.16)",
      },
      borderRadius: {
        xl2: "22px",
      },
    },
  },
  plugins: [],
};
export default config;
