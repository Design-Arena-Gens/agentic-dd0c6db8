/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef9f5',
          100: '#d7f1e6',
          200: '#afe3cd',
          300: '#7fd0b1',
          400: '#4bb891',
          500: '#2a9d8f',
          600: '#1f7b71',
          700: '#1b625b',
          800: '#184f4b',
          900: '#123937'
        }
      }
    }
  },
  plugins: []
};