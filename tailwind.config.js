/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#7C3AED",
        secondary: "#22D3EE",
        dark: "#0B1120",
        light: "#F8FAFC",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(124,58,237,0.15)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
}