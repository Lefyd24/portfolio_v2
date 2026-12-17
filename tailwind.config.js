/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './el/index.html',
    './js/**/*.js',
    './scripts/**/*.js',
    './templates/**/*.html',
    './feed/**/*.html',
    './el/feed/**/*.html',
  ],
  plugins: [require('@tailwindcss/typography')],
  theme: {
    extend: {
      fontFamily: {
        /* Instrument Sans has no Greek glyphs; Commissioner fills them in
           (Google Fonts only downloads its Greek subset when it is needed). */
        sans: ['Instrument Sans', 'Commissioner', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#050B14',
        },
        navy: {
          300: '#9cc3f5',
          400: '#3399ff',
          500: '#1e3a5f',
          600: '#152a45',
          700: '#0f1f35',
          800: '#0b1729',
          900: '#08111f',
        },
      },
    },
  },
}
