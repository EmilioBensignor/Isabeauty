import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts,jsx,tsx}',
    './app/components/**/*.{vue,js,ts}',
    './app/pages/**/*.vue',
    './app/layouts/**/*.vue',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#FAF8F5',
          blush: '#F2D9D9',
          rose: '#D4A0A0',
          mauve: '#B07A7A',
          plum: '#4A2040',
          champagne: '#E8D5B0',
          gold: '#C9A96E',
          cream: '#FDF6EE',
        },
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
