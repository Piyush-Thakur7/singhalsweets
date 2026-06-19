/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ivory: '#FFF6E9',
          maroon: '#6B0F1A',
          gold: '#D4A017',
          orange: '#F2994A',
          espresso: '#2E1A12',
        }
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
        accent: ['"Yeseva One"', 'serif'],
      },
      animation: {
        'shimmer-sweep': 'shimmer 2.5s infinite linear',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'diya-glow': 'glow 2s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 2px #D4A017)' },
          '50%': { filter: 'drop-shadow(0 0 10px #F2994A)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
