/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b1410',
        mint: '#5fe3a1',
        gold: '#e8c47a',
        aqua: '#4ecdc4',
        forest: '#1b4332',
        bark: '#2d4a22',
        panel: 'rgba(15,30,20,0.7)',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
