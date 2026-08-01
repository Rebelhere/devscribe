/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0F172A',
        surface: '#1B2336',
        card: '#1B2336',
        primary: '#1E293B',
        secondary: '#334155',
        accent: '#22C55E',
        'accent-foreground': '#0F172A',
        foreground: '#F8FAFC',
        muted: '#272F42',
        'muted-foreground': '#94A3B8',
        border: '#475569',
        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
        ring: '#1E293B',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}