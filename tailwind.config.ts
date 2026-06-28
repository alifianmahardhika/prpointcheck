import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        ground: '#EEF1F6',
        surface: '#FFFFFF',
        'surface-2': '#F5F7FA',
        ink: '#1A2035',
        'ink-2': '#4A5568',
        border: '#CDD5E0',
        red: {
          DEFAULT: '#C41E3A',
          light: '#FDF0F2',
          dark: '#9B1731',
        },
        blue: {
          DEFAULT: '#1E52A3',
          light: '#EEF3FB',
          dark: '#163C7A',
        },
        green: {
          DEFAULT: '#1A7A45',
          light: '#EDF7F2',
          dark: '#145C33',
        },
        amber: {
          DEFAULT: '#B45309',
          light: '#FFFBEB',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(26,32,53,0.08), 0 1px 2px -1px rgba(26,32,53,0.06)',
        'card-hover': '0 4px 12px 0 rgba(26,32,53,0.12), 0 2px 4px -1px rgba(26,32,53,0.08)',
        bar: '0 -2px 12px 0 rgba(26,32,53,0.10)',
      },
      animation: {
        'stamp-in': 'stampIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'fade-up': 'fadeUp 0.35s ease forwards',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        stampIn: {
          '0%': { transform: 'scale(2) rotate(-8deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(-4deg)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
