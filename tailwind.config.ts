import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#16161d",
        paper: "#f2f1ec",
        ink: "#1c1d22",
        body: "#4b4f58",
        muted: "#6b7280",
        line: "#e5e7eb",
        amber: "#f59e0b",
        ember: { DEFAULT: "#c2410c", bright: "#ea580c" },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
