/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'Siemreap', 'system-ui', 'sans-serif'] },
      colors: {
        paper: { DEFAULT: '#EEF0F7', card: '#FFFFFF' },
        night: { DEFAULT: '#0C1020', card: '#161B30' },
        ink: '#14172B',
        cobalt: '#2F4BFF',
      },
    },
  },
  plugins: [],
}
