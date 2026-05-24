/** @type {import('tailwindcss').Config} */

export default {
  content: ["./app/**/*.{ts,tsx,}"],
  theme: {
    extend: {
      colors: {
        primary: "#00743e",
        "primary-light": "#4c9d77",
        secondary: "#14b8a6",
        surface: "#ffffff",
        background: "#f8fafc",
        "text-primary": "#0f172a",
        "text-muted": "#475569",
        border: "#cbd5e1",
        accent: "#f59e0b",
        success: "#16a34a",
      },
    },
  },
  plugins: [],
};
