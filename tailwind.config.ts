import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem'
      },
      screens: { '2xl': '1280px' }
    },
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif']
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        gold: {
          50: '#FBF7EE',
          100: '#F4EBD0',
          200: '#E9D6A2',
          300: '#D9BC72',
          400: '#C9A150',
          500: '#B6873A',
          600: '#94682A',
          700: '#704F22',
          800: '#4E3818',
          900: '#2D2010'
        },
        sage: {
          50: '#F1F6F4',
          100: '#DCE9E3',
          200: '#B9D2C6',
          300: '#8FB7A6',
          400: '#6B9B86',
          500: '#4F8270',
          600: '#3D6859',
          700: '#305144',
          800: '#223A31',
          900: '#15241E'
        },
        ink: {
          50: '#F4F5F7',
          100: '#E7E9ED',
          200: '#C8CCD4',
          300: '#9097A4',
          400: '#5C6473',
          500: '#3B4350',
          600: '#262C36',
          700: '#1B2029',
          800: '#11151B',
          900: '#080A0E'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'marquee': 'marquee 30s linear infinite'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};
export default config;
