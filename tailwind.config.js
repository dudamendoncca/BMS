/** @type {import('tailwindcss').Config} */
export default {
  content: ['./public/index.html', './src/**/*.{js,html}'],
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#33ffaa',
          500: '#00ff88',
          600: '#00cc6a',
        },
        secondary: {
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a',
        },
        neon: {
          green: '#00ff88',
          greenLight: '#33ffaa',
        },
        dark: '#000000',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'scan-line': 'scanLine 3s linear infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scanLine: {
          '0%': { top: '-2px', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
      },
      boxShadow: {
        neon: '0 0 20px rgba(0, 255, 136, 0.3)',
        'neon-lg': '0 0 40px rgba(0, 255, 136, 0.4)',
        'neon-inner': 'inset 0 0 20px rgba(0, 255, 136, 0.1)',
      },
    },
  },
  plugins: [],
};
