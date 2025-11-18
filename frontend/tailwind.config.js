/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A90E2',
        success: '#27AE60',
        error: '#E74C3C',
        'text-dark': '#2C3E50',
        'text-light': '#7F8C8D',
      },
    },
  },
  plugins: [],
}

