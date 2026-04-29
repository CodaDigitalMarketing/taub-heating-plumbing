/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: "#FAF7F2",
          100: "#F0EBE3",
          200: "#E4DDD3",
          300: "#D4CBC0",
          400: "#B8ADA0",
          600: "#3D3530",
          800: "#2A2320",
          900: "#1E1915",
          950: "#151210",
        },
        maroon: {
          400: "#C45B6A",
          500: "#9B3344",
          600: "#832B3A",
          700: "#6B2330",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
