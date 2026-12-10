/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#10243A',
        deep: '#173B62',
        corp: '#3478B9',
        ice: '#EAF2F8',
        paper: '#F7F9FC',
        accent: '#F2A23A',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      boxShadow: { card: '0 1px 2px rgba(16,36,58,.06), 0 8px 24px -12px rgba(16,36,58,.18)' },
    },
  },
  plugins: [],
}
