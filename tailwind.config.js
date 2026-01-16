/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0F0F1E',
        'bg-secondary': '#1A1A2E',
        'bg-tertiary': '#25254A',
      },
    },
  },
  plugins: [],
}
