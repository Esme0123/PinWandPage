/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f1e3c4',
        'cream-soft': '#f8efd9',
        'cream-deep': '#e4cfa9',
        plum: '#774d78',
        'plum-deep': '#513052',
        'plum-ink': '#352137',
        mauve: '#af8eb1',
        'mauve-soft': '#c9b1ca',
        mint: '#b7d0cc',
        'mint-soft': '#d8e7e2',
        gold: '#c7a15a',
        'gold-soft': '#e3c98d',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        atelier: '0 30px 80px -30px rgba(81, 48, 82, 0.35)',
        card: '0 22px 60px -28px rgba(81, 48, 82, 0.45)',
        glow: '0 0 0 1px rgba(183, 208, 204, 0.8), 0 0 45px rgba(183, 208, 204, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%) rotate(12deg)' },
          '100%': { transform: 'translateX(220%) rotate(12deg)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(1.08)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        shimmer: 'shimmer 2.8s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
