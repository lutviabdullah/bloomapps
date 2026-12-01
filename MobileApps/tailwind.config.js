/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        oat: '#FFFDF7',
        cocoa: '#4A3548',
        cocoaSoft: '#7D637A',
        sakura: {
          50: '#FFF4F7',
          100: '#FFE4EC',
          200: '#FFD6E0',
          300: '#FFB3C6',
          400: '#FF8FAB',
          500: '#F26B8F',
        },
        matcha: {
          50: '#F2FBF4',
          100: '#E0F5E6',
          200: '#CBEAD3',
          300: '#9ADBB0',
          400: '#6EC48A',
          500: '#4EA86C',
        },
        lavender: {
          50: '#F7F3FF',
          100: '#EFE8FD',
          200: '#E7DCFA',
          300: '#C9B3F5',
          400: '#A78BFA',
          500: '#8B68F0',
        },
        butter: {
          100: '#FFF9D9',
          200: '#FFF2B2',
          300: '#FFE27A',
        },
        twilight: {
          bg: '#231C2E',
          card: '#2F263D',
          soft: '#3B304D',
          border: '#4A3C60',
          text: '#F7EEFA',
          muted: '#C8B8D6',
        },
      },
    },
  },
  plugins: [],
};
