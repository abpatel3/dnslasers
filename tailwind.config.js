/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./src/**/*.{html,js}",
    "./assets/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'dns-blue': '#2563EB',
        'dns-blue-dark': '#1D4ED8',
        'dns-red': '#D82027',
        'dns-navy': '#0F172A',
        'dns-navy-dark': '#020617',
        'surface-light': '#F8FAFC',
        'border-light': '#E2E8F0',
      },
      fontFamily: {
        sans: ['"Manrope"', '"Red Hat Display"', 'sans-serif'],
        mono: ['"Inter"', 'sans-serif'],
        manrope: ['"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        'custom': '24px',
        'custom-lg': '32px',
        'custom-xl': '36px',
      },
      boxShadow: {
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 20px 40px -10px rgba(37, 99, 235, 0.12)',
        'glow-blue': '0 0 40px -10px rgba(37, 99, 235, 0.3)',
        'glow-red': '0 0 40px -10px rgba(216, 32, 39, 0.3)',
      }
    },
  },
  plugins: [],
}
