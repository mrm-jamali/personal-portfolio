/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0d0a1e', violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' }, gold: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f5b301' } },
      fontFamily: { sans: ['Vazirmatn', 'Inter', 'system-ui', 'sans-serif'] },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0) scale(1)' }, '50%': { transform: 'translateY(-30px) scale(1.08)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        progress: { from: { width: '0%' }, to: { width: '100%' } },
        blink: { '50%': { opacity: '0' } },
        shine: { from: { transform: 'translateX(-120%)' }, to: { transform: 'translateX(220%)' } },
        spin: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        float: 'float 9s ease-in-out infinite', 'float-slow': 'float 14s ease-in-out infinite reverse',
        marquee: 'marquee 28s linear infinite', progress: 'progress 5s linear forwards',
        blink: 'blink 1s step-end infinite', shine: 'shine 2.6s ease-in-out infinite', 'spin-slow': 'spin 18s linear infinite',
      },
    },
  },
  plugins: [],
}
