/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#F5EFE6", // Beige / Cream
        secondary: "#FFFFFF", // White
        accent: "#1A1A1A", // Black
        "cafe-brown": "#8D6E63", // Subtle brown for text/accents if needed
        "cafe-light": "#D7CCC8", // Light tan for backgrounds
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
