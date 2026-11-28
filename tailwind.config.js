/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        article: ['Montserrat', 'Inter', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      colors: {
        // Monochrome system. Legacy names are kept so every page maps cleanly.
        paper: '#F7F6F3',
        cream: '#F7F6F3',
        ink: '#0B0B0B',
        dark: '#0B0B0B',
        primary: '#0B0B0B',
        secondary: '#6A6A66',
        muted: '#9A9A95',
        'accent-primary': '#0B0B0B',
        'accent-secondary': '#4A4A47',
        border: '#E4E2DD',
        line: '#D9D7D1',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
