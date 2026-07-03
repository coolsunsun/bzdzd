/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sg-blue': '#005EB8',
        'sg-green': '#009E5F',
        'sg-red': '#D93026',
        'sg-bg': '#F5F7FA',
        'sg-border': '#E5E6EB',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
}
