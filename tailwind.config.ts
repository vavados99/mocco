import type { Config } from 'tailwindcss';
import animatePlugin from 'tailwindcss-animate';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Legacy aliases — remapped onto new palette so existing utilities still resolve
        bg:       '#F6F0E6',
        'bg-warm':'#EBE0CC',
        surface:  '#FFFFFF',
        ink:      '#2A1D14',
        muted:    '#6B5544',
        accent:   { DEFAULT: '#B8814B', soft: '#D8B488', dark: '#A0703F' },
        'accent-2': '#D8B488',
        line:     '#E2D5BE',
        dark:     '#2A1D14',
        success:  '#3F7A4E',
        danger:   '#C33B1F',

        // New unified palette tokens (preferred going forward)
        cream:     '#F6F0E6',
        sand:      '#EBE0CC',
        porcelain: '#FFFFFF',
        mocha:     '#2A1D14',
        espresso:  '#1A1109',
        cocoa:     '#3D2B1E',
        paper:     '#FAF6EE',
        linen:     '#F0E8D8',
        'accent-caramel':      '#B8814B',
        'accent-caramel-dark': '#A0703F',
        'text-on-light':       '#2A1D14',
        'text-on-dark':        '#F6F0E6',
        'text-muted-on-light': '#6B5544',
        'border-soft':         '#E2D5BE',

        // Hero warm editorial slider tokens
        'cream-50':   '#FBF6EC',
        'cream-100':  '#F5EBD7',
        'coffee-700': '#5A341A',
        'coffee-900': '#2A1A12',
        'mocha-400':  '#D9A876',
        'mocha-500':  '#C8915A',
        'mocha-600':  '#A8743F',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Fraunces', 'Georgia', 'serif'],
        serif:   ['var(--font-serif)', 'Cormorant Garamond', 'Georgia', 'serif'],
        body:    ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '12': ['0.75rem',  { lineHeight: '1.4' }],
        '14': ['0.875rem', { lineHeight: '1.45' }],
        '16': ['1rem',     { lineHeight: '1.45' }],
        '18': ['1.125rem', { lineHeight: '1.4' }],
        '22': ['1.375rem', { lineHeight: '1.3' }],
        '32': ['2rem',     { lineHeight: '1.15' }],
        '56': ['3.5rem',   { lineHeight: '1.05' }],
      },
      boxShadow: {
        sm:    '0 1px 2px rgba(31,27,23,.06), 0 4px 12px rgba(31,27,23,.04)',
        hover: '0 8px 24px rgba(31,27,23,.10)',
      },
      borderRadius: {
        card:  '16px',
        input: '12px',
        pill:  '9999px',
      },
      transitionTimingFunction: {
        glaze: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'mesh-drift': {
          '0%':   { transform: 'translate(0,0) scale(1)' },
          '50%':  { transform: 'translate(-3%, 2%) scale(1.05)' },
          '100%': { transform: 'translate(0,0) scale(1)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%':       { opacity: '1',   transform: 'scale(1.1)' },
        },
        'cursor-blob': {
          '0%,100%': { transform: 'scale(1)' },
          '50%':     { transform: 'scale(1.15)' },
        },
        'route-dash': {
          '0%':   { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-8' },
        },
        'typewriter-cursor': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'zigzag-shift': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-4px)' },
        },
      },
      animation: {
        'marquee-x':         'marquee 30s linear infinite',
        'mesh-drift':        'mesh-drift 40s ease-in-out infinite',
        'pulse-slow':        'pulse-slow 2s ease-in-out infinite',
        'cursor-blob':       'cursor-blob 4s ease-in-out infinite',
        'route-dash':        'route-dash 4s linear infinite',
        'typewriter-cursor': 'typewriter-cursor 1s steps(1) infinite',
      },
    },
  },
  plugins: [animatePlugin],
};

export default config;
