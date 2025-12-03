/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark", "cupcake", "corporate"], // Temas disponibles
    darkTheme: "dark", // Tema oscuro por defecto
    base: true, // Aplica estilos base
    styled: true, // Incluye estilos de componentes
    utils: true, // Agrega clases utilitarias
    prefix: "", // Prefijo para clases de DaisyUI
    logs: true, // Muestra info en consola
    themeRoot: ":root", // El elemento HTML que tendrá el atributo de tema
  },
}
