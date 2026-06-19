import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0891B2',
        'primary-dark': '#0E7490',
        secondary: '#22D3EE',
        accent: '#059669',
        background: '#ECFEFF',
        foreground: '#164E63',
        muted: '#E8F1F6',
        border: '#A5F3FC',
        destructive: '#DC2626',
        ring: '#0891B2',
        'sky-glass': 'rgba(255,255,255,0.7)',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cloud-hero': 'radial-gradient(ellipse at 20% 20%, #ffffff 0%, transparent 55%), radial-gradient(ellipse at 80% 10%, #e0f7fa 0%, transparent 45%), radial-gradient(ellipse at 50% 70%, #ecfeff 0%, transparent 60%), linear-gradient(180deg, #ffffff 0%, #ecfeff 60%, #e0f7fa 100%)',
        'cyan-glow': 'radial-gradient(ellipse at center, #22d3ee22 0%, transparent 70%)',
        'glass-card': 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.6) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(8,145,178,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
        'glass-lg': '0 20px 60px rgba(8,145,178,0.12), inset 0 1px 0 rgba(255,255,255,0.9)',
        'glow-cyan': '0 0 30px rgba(34,211,238,0.3), 0 0 60px rgba(8,145,178,0.15)',
        'glow-sm': '0 0 15px rgba(34,211,238,0.25)',
        'card-hover': '0 25px 80px rgba(8,145,178,0.18), inset 0 1px 0 rgba(255,255,255,0.95)',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-med': 'floatMed 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'counter-up': 'counterUp 2s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'heartbeat': 'heartbeat 0.8s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatMed: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        scanLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        counterUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.3)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.3)' },
          '70%': { transform: 'scale(1)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
