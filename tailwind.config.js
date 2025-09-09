/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rosa-pastel': '#FFD6E8',
        'lilas-claro': '#EAD8FF',
        'roxo-suave': '#C8A2FF',
        'roxo-escuro': '#5B2A86',
        'rosa-vibrante': '#FF84C1',
        'off-white': '#FFF8F5',
        'preto-suave': '#222222',
      },
      fontFamily: {
        'bangers': ['Bangers', 'cursive'],
        'poppins': ['Poppins', 'sans-serif'],
        'nunito': ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
