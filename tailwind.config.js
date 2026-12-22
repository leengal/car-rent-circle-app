/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ألوان الداشبورد (Car Rent)
        primary: {
          DEFAULT: '#1D6FF2',
          dark: '#1557C0',
          light: '#E8F1FE',
        },
        // ألوان الهوم بيج (Circle)
        cyanBrand: '#00C2CB',
        darkBg: '#1E1E1E',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}