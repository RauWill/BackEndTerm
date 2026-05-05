/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        child: ['Nunito', 'Fredoka One', 'sans-serif'],
        parent: ['Inter', 'Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          red: '#EF4444',
          blue: '#3B82F6',
          yellow: '#FBBF24',
          green: '#22C55E',
          purple: '#A855F7',
          orange: '#F97316',
          pink: '#EC4899',
        },
        child: {
          bg: '#FFF9F0',
          card: '#FFFFFF',
          text: '#1E293B',
        },
      },
      borderRadius: {
        xl2: '16px',
        xl3: '20px',
        xl4: '24px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        wiggle: 'wiggle 0.5s ease-in-out',
        'pop-in': 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        shimmer: 'shimmer 1.5s infinite',
        float: 'float 3s ease-in-out infinite',
        confetti: 'confetti 1s ease forwards',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        popIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        child: '0 8px 24px rgba(0,0,0,0.12)',
        'child-lg': '0 16px 40px rgba(0,0,0,0.16)',
        btn: '0 4px 12px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
};
