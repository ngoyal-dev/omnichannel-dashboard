/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bm-dark': '#1B3A6B',
        'bm-medium': '#2563EB',
        'bm-light': '#93C5FD',
        'bm-accent': '#0891B2',
        'bm-bg': '#EFF6FF',
      },
    },
  },
  plugins: [],
}
