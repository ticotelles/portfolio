import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#06080c',
          900: '#0a0d13',
          800: '#10141c',
          700: '#171c26',
          600: '#232a37',
        },
        fg: {
          DEFAULT: '#e8ecf3',
          muted: '#9aa4b5',
          subtle: '#677286',
        },
        accent: {
          DEFAULT: '#c4f25a',
          dim: '#9cc23f',
        },
        signal: '#6aa8ff',
        line: 'rgb(255 255 255 / 0.08)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
