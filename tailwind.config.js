/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  safelist: ['animate-rise', 'animate-drift', 'animate-shimmer'],
  theme: {
    extend: {
      colors: {
        // Warm, traditional Kerala palette — no blues/purples/neon.
        leaf: {
          DEFAULT: '#2E7D32', // banana leaf green
          dark: '#1B5E20',
          light: '#4C8C4A',
        },
        kerala: {
          yellow: '#FFD54F',
          yellowDeep: '#E0A800',
        },
        cream: '#FFF8E1',
        earth: {
          DEFAULT: '#5C3A1E',
          light: '#8A5A2E',
        },
        curry: '#8C3418',
      },
      fontFamily: {
        malayalam: ['"Noto Serif Malayalam"', 'serif'],
        body: ['"Noto Sans Malayalam"', '"Manrope"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      backgroundImage: {
        'leaf-radial':
          'radial-gradient(circle at 50% 20%, rgba(46,125,50,0.35), transparent 60%)',
        'yellow-glow':
          'radial-gradient(circle, rgba(255,213,79,0.45), transparent 70%)',
        'earthy-gradient':
          'linear-gradient(160deg, #1B5E20 0%, #2E7D32 45%, #E0A800 100%)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-16px) translateX(6px)' },
        },
        rise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.5' },
          '100%': { transform: 'translateY(-110vh) scale(1.3)', opacity: '0' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        drift: 'drift 6s ease-in-out infinite',
        rise: 'rise linear infinite',
        shimmer: 'shimmer 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
