/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080B12",
        surface: "#0F1520",
        surface2: "#141C2B",
        line: "#22314A",
        cyan: {
          DEFAULT: "#2FE6C6",
          soft: "#9FF3E4",
        },
        amber: {
          DEFAULT: "#F5B84F",
        },
        mist: "#8CA0BC",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(143,168,204,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(143,168,204,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
