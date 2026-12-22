// Con Tailwind CSS 4 los colores y la tipografía del tema se definen en
// src/index.css (bloque @theme). Este archivo se conserva únicamente por si
// algún día necesitas cargarlo con la directiva @config.
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
