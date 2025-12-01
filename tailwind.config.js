/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'nav': '900px', // Custom breakpoint for header/navbar
      },
      colors: {
        primary: '#1E40AF',
        'primary-dark': '#1E3A8A',
        secondary: '#6366F1',
        success: '#10B981',
        error: '#EF4444',
        surface: '#F9FAFB',
        background: '#FFFFFF',
        'text-primary': '#111827',
        'text-secondary': '#6B7280',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },
      keyframes: {
        fadeSlideIn: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
      },
      animation: {
        'fade-slide-in': 'fadeSlideIn 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
