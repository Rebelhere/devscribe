/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#090d16',
        surface: '#0f172a',
        'surface-hover': '#1e293b',
        card: '#111827',
        'card-hover': '#1f2937',
        primary: '#1e293b',
        secondary: '#334155',
        accent: '#06b6d4',
        'accent-purple': '#a855f7',
        'accent-pink': '#ec4899',
        'accent-foreground': '#090d16',
        foreground: '#f8fafc',
        muted: '#1e293b',
        'muted-foreground': '#94a3b8',
        border: '#1e293b',
        'border-subtle': '#334155/50',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        ring: '#06b6d4',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 20px -3px rgba(6, 182, 212, 0.35)',
        'glow-purple': '0 0 20px -3px rgba(168, 85, 247, 0.35)',
        'glow-combined': '0 0 25px -2px rgba(6, 182, 212, 0.25), 0 0 35px -5px rgba(236, 72, 153, 0.2)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(168, 85, 247, 0.15) 50%, rgba(236, 72, 153, 0.1) 100%)',
        'brand-gradient': 'linear-gradient(135deg, #06b6d4 0%, #a855f7 50%, #ec4899 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}