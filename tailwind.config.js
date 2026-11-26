/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        cream: '#FAF6F0',
        dark: '#0D2B26',
        primary: '#16211F',
        secondary: '#6B7280',
        'accent-primary': '#E8622A',
        'accent-secondary': '#2F8F7A',
        border: '#E6E1D8',
      },
    },
  },
  plugins: [],
}

