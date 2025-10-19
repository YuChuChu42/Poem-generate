/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f8f9fa',
          100: '#e9ecef',
          200: '#dee2e6',
          300: '#ced4da',
          400: '#adb5bd',
          500: '#6c757d',
          600: '#495057',
          700: '#343a40',
          800: '#212529',
          900: '#0d0d0d',
        },
        poetry: {
          primary: '#8B4513',
          secondary: '#CD853F',
          accent: '#DEB887',
        }
      },
      fontFamily: {
        'chinese': ['Ma Shan Zheng', 'KaiTi', 'STKaiti', 'serif'],
      },
      animation: {
        'ink-spread': 'inkSpread 2s ease-out',
        'fade-in': 'fadeIn 0.8s ease-in',
      },
      keyframes: {
        inkSpread: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}


