/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./thankYou.html", "./src/**/*.{js,html,css}"],
  theme: {
    extend: {
      colors: {
        canvas: "#131720",
        recessed: "#10141c",
        surface: "#191e2a",
        elevated: "#1f2635",
        ink: {
          DEFAULT: "#d8dee9",
          soft: "#9aa5b6",
          muted: "#7b8798",
        },
        line: {
          DEFAULT: "rgba(148, 163, 184, 0.14)",
          strong: "rgba(148, 163, 184, 0.24)",
        },
        accent: {
          DEFAULT: "#6fb5a8",
          hover: "#84c4b8",
          soft: "rgba(111, 181, 168, 0.10)",
          border: "rgba(111, 181, 168, 0.28)",
        },
        sand: {
          DEFAULT: "#cbb084",
          soft: "rgba(203, 176, 132, 0.10)",
          border: "rgba(203, 176, 132, 0.26)",
        },
        steel: {
          DEFAULT: "#8aa8c7",
          soft: "rgba(138, 168, 199, 0.10)",
          border: "rgba(138, 168, 199, 0.26)",
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      boxShadow: {
        soft: "0 12px 32px -12px rgba(6, 9, 15, 0.45)",
      },
    },
  },
  plugins: [],
};
