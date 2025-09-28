/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 15%, 95%)',
        accent: 'hsl(130, 60%, 45%)',
        border: 'hsl(220, 10%, 85%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(220, 15%, 20%)',
        textSecondary: 'hsl(220, 10%, 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(0, 0%, 0%, 0.05)',
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.1)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.2, 0.8, 0.4, 1)',
      },
      transitionDuration: {
        'fast': '100ms',
        'base': '200ms',
      }
    },
  },
  plugins: [],
}