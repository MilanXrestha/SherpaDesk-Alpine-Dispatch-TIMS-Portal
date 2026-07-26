/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        alpine: {
          dark: '#0B0F19',
          card: '#111827',
          border: '#1E293B',
          blue: '#0284C7',
          sky: '#38BDF8',
          amber: '#F59E0B',
          emerald: '#10B981',
          crimson: '#E11D48',
        },
        sherpa: {
          blue: '#1E3A8A',
          sky: '#0284C7',
          emerald: '#047857',
          slate: '#0F172A',
        }
      },
      boxShadow: {
        'alpine': '0 20px 50px -12px rgba(0, 0, 0, 0.5)',
        'soft': '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
