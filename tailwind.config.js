/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#ced9fd',
          300: '#b1c2fb',
          400: '#7695f9',
          500: '#3b67f7',
          600: '#355de6',
          700: '#2c4ebf',
          800: '#233e99',
          900: '#1d337d',
        },
      },
    },
  },
  plugins: [],
}
