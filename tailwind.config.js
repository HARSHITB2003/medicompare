/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        medical: {
          deep: '#0A1628',
          teal: '#0D9488',
        },
      },
      animation: {
        'glow-border': 'glow-border 3s ease-in-out infinite',
        'float-pill': 'float-pill 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'glow-border': {
          '0%, 100%': { borderColor: 'rgba(13, 148, 136, 0.4)', boxShadow: '0 0 5px rgba(13, 148, 136, 0.2)' },
          '50%': { borderColor: 'rgba(13, 148, 136, 0.8)', boxShadow: '0 0 20px rgba(13, 148, 136, 0.6)' },
        },
        'float-pill': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(10deg)' },
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
      },
    },
  },
  plugins: [],
}
