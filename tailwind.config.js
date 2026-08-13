/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        portfolioBg: '#F5F8F3',
        portfolioSurface: '#FFFFFF',
        portfolioTextPrimary: '#111111',
        portfolioTextSecondary: '#6B6B6B',
        portfolioBorder: '#E5E7E3',
        accentGreenBg: '#DDEBDD',
        accentPurpleBg: '#E6DDF8',
        accentYellowBg: '#F3F0A8',
        accentBlueBg: '#DDEBF7',
        accentGreen: '#6FA77A',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      }
    },
  },
  plugins: [],
}
