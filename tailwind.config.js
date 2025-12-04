module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neutral: 'var(--color-neutral)',
        'light-gray': 'var(--color-light-gray)',
        'dark-black': 'var(--color-dark-black)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        'neutral-dark': 'var(--color-neutral-dark)',
        'full-black': 'var(--color-full-black)',
        'light-purple': 'var(--color-light-purple)',
        purple: 'var(--color-purple)',
      },
      fontSize: {
        '6': 'var(--text-6)',
        '13': 'var(--text-size-13)',
        '18': 'var(--font-18)',
      },
      height: {
        '650': 'var(--color-h-650)',
      }
    },
  },
  plugins: [],
}