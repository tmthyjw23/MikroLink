/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E88E5',
        background: '#F8FAFC',
        surface: '#FFFFFF',
        'text-main': '#1E293B',
        'text-muted': '#64748B',
      },
    },
  },
  plugins: [],
}

