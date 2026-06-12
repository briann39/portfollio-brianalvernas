/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}", "./**/*.html"],
  theme: {
    extend: {
      colors: {
        fondo: "var(--color-fondo)",
        texto: "var(--color-texto)",
      },
    },
  },
  plugins: [],
};
