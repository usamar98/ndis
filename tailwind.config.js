/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cloud: 'oklch(98.5% 0.006 218)',
        porcelain: 'oklch(96.8% 0.012 218)',
        mist: 'oklch(93.8% 0.018 218)',
        ink: 'oklch(24% 0.035 235)',
        graphite: 'oklch(40% 0.032 235)',
        soft: 'oklch(55% 0.035 235)',
        aqua: {
          50: 'oklch(97.1% 0.026 196)',
          100: 'oklch(93.8% 0.045 195)',
          500: 'oklch(64% 0.106 195)',
          600: 'oklch(55% 0.112 197)',
          700: 'oklch(45% 0.095 198)'
        },
        harbour: {
          50: 'oklch(96.8% 0.023 232)',
          100: 'oklch(93.2% 0.042 232)',
          500: 'oklch(58% 0.128 238)',
          600: 'oklch(49% 0.122 239)',
          700: 'oklch(39% 0.102 240)'
        },
        coral: 'oklch(70% 0.115 42)'
      },
      fontFamily: {
        sans: ['Manrope', 'Segoe UI', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 60px -28px oklch(38% 0.065 235 / 0.34)',
        card: '0 18px 38px -28px oklch(36% 0.06 230 / 0.32)'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.72', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' }
        },
        slide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        fadeUp: 'fadeUp 760ms cubic-bezier(0.16, 1, 0.3, 1) both',
        float: 'float 5.5s ease-in-out infinite',
        pulseSoft: 'pulseSoft 2.8s ease-in-out infinite',
        slide: 'slide 24s linear infinite'
      }
    }
  },
  plugins: []
};
