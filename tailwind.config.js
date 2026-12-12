/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: "#FF2A6D",
          dark: "#0D0D11",
          card: "#16161D",
          light: "#F4F4F9",
          gray: "#8A8A93"
        }
      }
    },
  },
  plugins: [],
}
