/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#2a2d3a',
        'darker-bg': '#1e2028',
        'sidebar-bg': '#252836',
        'blue-link': '#4a9eff',
        'blue-hover': '#6bb6ff',
        'coral': '#ff6b6b',
        'coral-hover': '#ff5252',
        'purple-accent': '#8b5cf6',
        'text-gray': '#a0a9c0',
        'text-light': '#e2e8f0',
        'border-gray': '#3a3f4b'
      },
      fontFamily: {
        'mono': ['Monaco', 'Menlo', 'Ubuntu Mono', 'monospace']
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem'
      }
    },
  },
  plugins: [],
}