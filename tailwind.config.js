/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ff: {
          50: '#E0AAFF',
          100: '#C77DFF',
          200: '#9D4EDD',
          300: '#7B2CBF',
          400: '#5A189A',
          500: '#3C096C',
          600: '#240046',
          700: '#10002B'
        }
      }
    }
  },
  plugins: []
}