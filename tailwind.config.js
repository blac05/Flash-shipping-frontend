/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: '#0A1628', light: '#112040', deep: '#060F1E' },
        flash:   { DEFAULT: '#1A6FD4', bright: '#2196F3', cyan: '#00C6FF' },
        gold:    '#F5A623',
      },
      fontFamily: {
        display: ['Rajdhani', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      animation: {
        'float':  'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
