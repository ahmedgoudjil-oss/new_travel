/** @type (https://t.me/type) {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['DM Sans', 'sans-serif'],
      },
      colors: {
        primary: '#0077B6',      // Deep Blue
        secondary: '#00B4D8',    // Sky Blue
        accent: '#90E0EF',       // Light Aqua
        background: '#F8FBFF',   // Soft White
        dark: '#1B1B1B',         // Text
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 119, 182, 0.08)',
        'medium': '0 4px 16px rgba(0, 119, 182, 0.12)',
        'glow': '0 0 20px rgba(0, 180, 216, 0.3)',
      }
    },
  },
  plugins: [],
}