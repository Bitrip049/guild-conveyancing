/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Navy — primary brand dark (from logo)
        navy: {
          DEFAULT: '#0a192f',
          50: '#f4f6f9',
          100: '#e4e9f1',
          200: '#c7d2e2',
          300: '#9aaecb',
          400: '#6781ab',
          500: '#456090',
          600: '#334b75',
          700: '#112240',
          800: '#0a192f',
          900: '#060f1e',
          950: '#030813',
        },
        // Rose gold — primary brand accent (from logo)
        rose: {
          DEFAULT: '#b76e79',
          50: '#fbf5f6',
          100: '#f6e9eb',
          200: '#ecd1d6',
          300: '#dcaeb6',
          400: '#c98a93',
          500: '#b76e79',
          600: '#9a5a64',
          700: '#7f4a53',
          800: '#6a4047',
          900: '#5a383e',
        },
        // Cream / neutral surfaces
        cream: {
          DEFAULT: '#faf8f5',
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f5f2ee',
          300: '#ece6df',
        },
        ink: '#1a1a19',
        slate: '#4a5568',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(10, 25, 47, 0.10)',
        card: '0 10px 40px -12px rgba(10, 25, 47, 0.14)',
        lift: '0 24px 60px -18px rgba(10, 25, 47, 0.28)',
        rose: '0 14px 40px -12px rgba(183, 110, 121, 0.45)',
      },
      backgroundImage: {
        'rose-gradient': 'linear-gradient(135deg, #c98a93 0%, #b76e79 50%, #9a5a64 100%)',
        'navy-gradient': 'linear-gradient(160deg, #112240 0%, #0a192f 55%, #060f1e 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.9s ease forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
