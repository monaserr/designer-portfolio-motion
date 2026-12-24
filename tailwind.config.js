/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#111111', paper: '#F4F1EC', accent: '#E4572E' },
      fontFamily: { sans: ['"Helvetica Neue"', '"Segoe UI"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
