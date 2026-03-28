/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      colors: {
        ink:   '#0a1520',
        navy:  '#0f2035',
        mid:   '#1c3a57',
        gold:  '#c8861a',
        gold2: '#dfa03a',
        gold3: '#f0bd6a',
        chalk: '#f5f1eb',
      },
      animation: {
        fadeUp:    'fadeUp 1s ease both',
        fadeIn:    'fadeIn 0.8s ease both',
        pulse:     'pulse 2s ease-in-out infinite',
        scFlow:    'scFlow 2.2s ease-in-out infinite',
        reel:      'reelScroll 110s linear infinite',
        waPop:     'waPop 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        pulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%':       { opacity: '0.3', transform: 'scale(0.8)' },
        },
        scFlow: {
          '0%':   { top: '-60%' },
          '100%': { top: '160%' },
        },
        reelScroll: {
          to: { transform: 'translateX(-50%)' },
        },
        waPop: {
          '0%, 100%': { boxShadow: '0 8px 32px rgba(37,211,102,.35)' },
          '50%':       { boxShadow: '0 8px 48px rgba(37,211,102,.65), 0 0 0 8px rgba(37,211,102,.08)' },
        },
      },
    },
  },
  plugins: [],
}
