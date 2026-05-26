/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Noto Serif"', 'Georgia', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        ink: {
          red: '#e8341a',
          dark: '#0a0a0a',
          cream: '#f5f0e8',
          muted: '#7a7060',
        },
      },
    },
  },
  plugins: [],
}
