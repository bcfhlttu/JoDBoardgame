
import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: 'var(--primary-color)',
        'primary-dark': 'var(--primary-dark)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
      },
    },
  },
  plugins: [],
} satisfies Config
