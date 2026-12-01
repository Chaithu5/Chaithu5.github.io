/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Taps on phones must not leave buttons and cards stuck in their hover style
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',       // background colours are set in index.css
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        primary: '#CC1414',     // Iron Man / Spider-Man red
        'primary-light': '#FF3B3B',
        gold: '#E8A000',        // Iron Man gold
        'gold-light': '#FFBE00',
        jarvis: '#00C8FF',      // Jarvis HUD cyan-blue
        'jarvis-light': '#5DECFF',
        foreground: '#F0EAF0',  // warm white
        muted: '#8A8FA0',
        border: 'rgb(var(--c-border) / <alpha-value>)',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
