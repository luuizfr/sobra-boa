/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Sobra Boa — verde (alimento/sustentabilidade),
        // âmbar (cuidado/acolhimento) e tons neutros com bom contraste.
        marca: {
          50: "#f0faf2",
          100: "#dcf3e1",
          200: "#bce7c7",
          300: "#8ed4a2",
          400: "#57b876",
          500: "#2e9e57",
          600: "#1f7f45",
          700: "#1b6539",
          800: "#195030",
          900: "#154229",
        },
        acolhe: {
          400: "#f6b545",
          500: "#ef9f1f",
          600: "#d98310",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
