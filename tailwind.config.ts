import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#07090c",
          900: "#0b0f14",
          850: "#10161d",
          800: "#141b23",
          700: "#202a35"
        },
        profit: "#22f58d",
        loss: "#ff3b64",
        warning: "#ffd166"
      },
      boxShadow: {
        glow: "0 0 28px rgba(34, 245, 141, 0.12)",
        danger: "0 0 28px rgba(255, 59, 100, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
