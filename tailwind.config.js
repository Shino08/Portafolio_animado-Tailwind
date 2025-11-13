/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Extiende la paleta de colores
      colors: {
        'navy-blue': {
          DEFAULT: '#17275c',
          dark: '#0e1a3a',
        },
        'off-white': '#f5f5f7',
      },

      backgroundImage:{
        "open-menu": "url('../assets/menu-right.png')",
        "close-menu": "url('../assets/x-square.png')",
      },
      // Animaciones personalizadas
      animation: {
        'circle-in': 'circle-in 0.5s ease-in-out forwards',
        'circle-out': 'circle-out 0.5s ease-in-out forwards',
      },
      keyframes: {
        'circle-in': {
          '0%': { 'clip-path': 'circle(0% at top right)' },
          '100%': { 'clip-path': 'circle(150% at top right)' },
        },
        'circle-out': {
          '0%': { 'clip-path': 'circle(150% at top right)' },
          '100%': { 'clip-path': 'circle(0% at top right)' },
        },
      },
      // Utilidades personalizadas para el menú
      clipPath: {
        'circle-0': 'circle(0% at top right)',
        'circle-full': 'circle(150% at top right)',
      },
    },
  },
  plugins: [
    // Plugin para clip-path (opcional)
    require('tailwind-clip-path'),
    // Plugin para animaciones
    require('tailwindcss-animate'),
    // Plugin para transform 3D (útil para efectos de menú)
    require('tailwindcss-3d'),
  ],
}