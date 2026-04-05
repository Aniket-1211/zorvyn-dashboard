/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        mist: '#f8fafc',
        brand: '#0f766e',
        sand: '#fff7ed',
      },
      boxShadow: {
        soft: '0 20px 45px -25px rgba(15, 23, 42, 0.28)',
      },
    },
  },
  plugins: [],
}
