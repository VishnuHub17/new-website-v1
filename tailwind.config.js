/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FAFAF8',
        ink: '#222226',
        violet: {
          DEFAULT: '#5B4BF0',
          tint: '#EEEDFD',
        },
        cta: {
          DEFAULT: '#7ED321',
          dark: '#5DA815',
          ink: '#0F2A00',
        },
        roadmap: {
          blue: '#2F6BFF',
          'blue-tint': '#CFE0FF',
          orange: '#F97316',
          'orange-tint': '#FFDDC4',
          green: '#16A34A',
          'green-tint': '#CDEFD9',
          red: '#E5484D',
          'red-tint': '#FAD2D4',
        },
        navy: '#1B1650',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"DejaVu Sans Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '24px',
        'card-sm': '22px',
        'card-lg': '26px',
      },
    },
  },
  plugins: [],
};
