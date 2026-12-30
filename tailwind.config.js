/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#F5F8FB',
        surface: '#EBF1F6',
        pastel: {
          DEFAULT: '#E2ECF5',
          soft: '#EEF4FA',
          strong: '#CFE0F0',
          slate: '#E6ECEF',
        },
        ink: {
          DEFAULT: '#1E293B',
          secondary: '#475569',
          muted: '#74859A',
        },
        line: '#D6E1EC',
        accent: {
          DEFAULT: '#4F749B',
          hover: '#3E5E80',
          soft: '#DCE8F5',
        },
      },
      letterSpacing: {
        editorial: '0.16em',
      },
    },
  },
  plugins: [],
};
