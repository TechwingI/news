// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        secondary: '#dc2626'
      },
      borderRadius: {
        'button': '8px'
      }
    },
  },
  plugins: [],
}
