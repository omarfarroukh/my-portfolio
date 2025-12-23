/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        'terminal-green': '#00ff00',
        'terminal-black': '#0a0a0a',
        'terminal-glow': '#003300',
      },
      fontFamily: {
        mono: ['VT323', 'monospace'],
      },
      animation: {
        scanline: 'scanline 8s linear infinite',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
};
